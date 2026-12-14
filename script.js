var menuToggle = document.getElementById("menuToggle");
var navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
        var opened = navLinks.classList.contains("open");
        menuToggle.textContent = opened ? "×" : "☰";
        menuToggle.setAttribute("aria-expanded", opened);
    });

    document.querySelectorAll(".navlinks a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

var year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
