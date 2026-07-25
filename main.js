// Progressive enhancement only — the form works without this script
// (a real backend would receive the POST); here we confirm inline
// so the demo is self-contained.
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const confirmation = document.getElementById("form-confirmation");
    form.hidden = true;
    confirmation.hidden = false;
    confirmation.focus();
  });
});

// Scroll reveal for elements marked .reveal. Falls back to fully visible
// (see .no-js rule in styles.css) if this script never runs, and does
// nothing extra if the user has asked for reduced motion.
document.documentElement.classList.remove("no-js");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  document.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
}
