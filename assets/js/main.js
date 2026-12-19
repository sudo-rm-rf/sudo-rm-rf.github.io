(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mirror = document.querySelector(".mirror");
  const stars = document.querySelector(".stars");
  if (stars) {
    for (let i = 0; i < 40; i++) {
      const s = document.createElement("span");
      s.className = "star" + (i % 9 === 0 ? " twinkle" : "");
      // Deterministic positions avoid visual jumping between reloads.
      s.style.left = ((i * 47.31 + 13) % 100) + "%";
      s.style.top = ((i * 31.19 + 7) % 100) + "%";
      s.style.animationDelay = (i % 7) * -0.65 + "s";
      stars.appendChild(s);
    }
  }
  if (mirror && !reduced.matches && window.matchMedia("(pointer:fine)").matches) {
    let x = 50, y = 38, tx = 50, ty = 38, active = true;
    mirror.addEventListener("pointermove", (e) => {
      const rect = mirror.getBoundingClientRect();
      tx = ((e.clientX - rect.left) / rect.width) * 100;
      ty = ((e.clientY - rect.top) / rect.height) * 100;
    });
    mirror.addEventListener("pointerleave", () => { tx = 50; ty = 38; });
    const tick = () => {
      if (!active) return;
      x += (tx - x) * .055;
      y += (ty - y) * .055;
      mirror.style.setProperty("--mx", x + "%");
      mirror.style.setProperty("--my", y + "%");
      requestAnimationFrame(tick);
    };
    tick();
    reduced.addEventListener("change", (event) => {
      if (event.matches) { active = false; mirror.style.removeProperty("--mx"); mirror.style.removeProperty("--my"); }
    });
  }
  const reveal = document.querySelectorAll(".reveal");
  if (!reduced.matches && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, {threshold: .12});
    reveal.forEach(element => observer.observe(element));
  } else {
    reveal.forEach(element => element.classList.add("visible"));
  }
  document.querySelectorAll(".work").forEach(card => {
    card.addEventListener("pointerdown", () => {
      card.classList.remove("shine");
      void card.offsetWidth;
      card.classList.add("shine");
    });
    card.addEventListener("animationend", () => card.classList.remove("shine"));
  });
  const demo = document.querySelector(".demo");
  const activate = () => demo && demo.classList.add("active");
  if (demo) {
    demo.querySelectorAll("circle").forEach(circle => circle.addEventListener("click", activate));
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries, observer) => {
        if (entries.some(entry => entry.isIntersecting)) { activate(); observer.disconnect(); }
      }, {threshold: .5});
      obs.observe(demo);
    } else activate();
  }
})();
