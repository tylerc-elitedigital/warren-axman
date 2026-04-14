// === WARREN AXMAN LAW - JAVASCRIPT ===
// Written by Kyle (Warren's nephew, age 16)
// "I'm still learning, Uncle Warren"

// Fake visitor counter that goes up
(function () {
    var count = 14338;
    var el = document.getElementById('visitorCount');
    if (el) {
        setInterval(function () {
            count += Math.floor(Math.random() * 3);
            el.textContent = count.toLocaleString().padStart(11, '0');
        }, 4000);
    }
})();

// Form submission
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    var messages = [
        "✅ Form submitted! Warren will review this during his lunch break (usually shawarma Tuesdays).",
        "✅ Got it! Warren has been notified via his Hotmail account.",
        "✅ Thank you! Warren is already putting on his good suit.",
        "✅ Submitted! Warren will call you back between 2-4 business days (or whenever his mom drops off his car)."
    ];

    var msg = messages[Math.floor(Math.random() * messages.length)];
    alert(msg);
    this.reset();
});

// Cursor trail of tiny spiders
(function () {
    document.addEventListener('mousemove', function (e) {
        if (Math.random() > 0.92) {
            var spider = document.createElement('span');
            spider.textContent = '🕷️';
            spider.style.cssText =
                'position:fixed;pointer-events:none;font-size:' +
                (10 + Math.random() * 12) + 'px;z-index:9999;' +
                'left:' + e.clientX + 'px;top:' + e.clientY + 'px;' +
                'transition:all 1.5s ease-out;opacity:1;';
            document.body.appendChild(spider);

            setTimeout(function () {
                spider.style.opacity = '0';
                spider.style.top = (e.clientY + 60 + Math.random() * 40) + 'px';
                spider.style.left = (e.clientX + (Math.random() - 0.5) * 80) + 'px';
            }, 50);

            setTimeout(function () {
                spider.remove();
            }, 1600);
        }
    });
})();

// Random "Warren fact" popup after 15 seconds
setTimeout(function () {
    var facts = [
        "🕷️ FUN FACT: Warren still won't eat at that McDonald's.",
        "⚖️ DID YOU KNOW: Warren's briefcase is from Winners. It cost $29.99.",
        "📞 WARREN TIP: If you call after 5pm, try his cell. He's usually at his mom's.",
        "🏆 ACHIEVEMENT: Warren was once featured in the Scarborough Mirror (letters to the editor section)."
    ];
    var fact = facts[Math.floor(Math.random() * facts.length)];

    var popup = document.createElement('div');
    popup.innerHTML =
        '<div style="position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);' +
        'background:linear-gradient(135deg,#1a1a6e,#0d0d3d);border:4px outset #ffd700;' +
        'padding:30px;z-index:10000;max-width:400px;text-align:center;' +
        'box-shadow:0 0 40px rgba(255,215,0,0.3);color:#ffd700;font-family:Comic Sans MS,cursive;">' +
        '<p style="font-size:18px;margin-bottom:15px;">' + fact + '</p>' +
        '<button onclick="this.parentElement.parentElement.remove()" ' +
        'style="background:#ff0000;color:#fff;border:3px outset #ff6666;padding:8px 25px;' +
        'font-size:14px;cursor:pointer;font-family:Impact,sans-serif;letter-spacing:1px;">' +
        'OK, THANKS WARREN</button></div>';
    document.body.appendChild(popup);
}, 15000);

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Title bar animation
(function () {
    var titles = [
        "Warren Axman - Toronto Lawyer",
        "⚖️ CALL (416) 555-LAWS ⚖️",
        "🕷️ Were You Bitten? 🕷️",
        "FREE CONSULTATION* (*not really)",
        "Warren Axman Law - Est. 2019"
    ];
    var i = 0;
    setInterval(function () {
        document.title = titles[i];
        i = (i + 1) % titles.length;
    }, 3000);
})();

// Console easter egg
console.log('%c⚖️ WARREN AXMAN LAW ⚖️', 'font-size:24px;color:gold;background:#1a0a2e;padding:10px;');
console.log('%cIf you\'re reading this, you\'re probably more qualified to build this website than Kyle.', 'font-size:12px;color:gray;');
console.log('%cAlso Warren says hi. And asks if you\'ve been bitten by any spiders lately.', 'font-size:12px;color:red;');
