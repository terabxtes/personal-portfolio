// Dynamic year
document.getElementById("year").textContent = new Date().getFullYear();

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 70, behavior: "smooth" });
    }
  });
});

// Filter projects
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".project");
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const key = btn.dataset.filter;
    cards.forEach((card) => {
      if (key === "all") {
        card.style.display = "flex";
        return;
      }
      const has = card.dataset.tags.split(" ").includes(key);
      card.style.display = has ? "flex" : "none";
    });
  });
});

// Contact form
const form = document.getElementById("contactForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thanks! I'll get back to you shortly.");
  form.reset();
});

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.animate(
          [
            { opacity: 0, transform: "translateY(10px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 500, fill: "forwards" }
        );
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document
  .querySelectorAll(".xp, .project, .card")
  .forEach((el) => observer.observe(el));

// ===== Style toggle (Bloom) =====
const toggleBtn = document.querySelector(".style-toggle");
if (toggleBtn) {
  // initialize from saved preference
  const saved = localStorage.getItem("style-bloom") === "true";
  if (saved) {
    document.body.classList.add("bloom");
    toggleBtn.setAttribute("aria-pressed", "true");
    toggleBtn.textContent = "Classic";
  }
  toggleBtn.addEventListener("click", () => {
    const on = document.body.classList.toggle("bloom");
    toggleBtn.setAttribute("aria-pressed", on ? "true" : "false");
    toggleBtn.textContent = on ? "Classic" : "Bloom";
    localStorage.setItem("style-bloom", on ? "true" : "false");
  });
}
