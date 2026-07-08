(function () {
    "use strict";

    const DEFAULT_TITLE = "רגעים, חוויות וזיכרונות משנת הלימודים";
    const MUSIC_VIDEO_ID = "UhNVfJrcdWs";
    const MUSIC_PLAYLIST_IDS = ["UhNVfJrcdWs", "z27U2kmQ6TI", "1Uz0MWirnwI"];
    const MUSIC_START_SECONDS = 0;
    const MUSIC_VOLUME_BY_STAGE = [6, 12, 19, 28, 38];
    const JOURNEY_QUOTE_LINES = [
        "מַסָּע מֻצְלָח לֹא מִסְתַּיֵּם לְעוֹלָם, הַקִּילוֹמֶטְרִים כֵּן.",
        "אַךְ הַזְּמַן נִשְׁאָר חָקוּק בְּתוֹכֵנוּ וְהוֹפֵךְ לְחֵלֶק מֵאִתָּנוּ.",
        "בְּסוֹף הַמַּסָּע אֲנַחְנוּ מַרְגִּישִׁים יוֹתֵר אַסִּירֵי תּוֹדָה.",
        "כְּאִלּוּ הַדֶּרֶךְ עָבְרָה בְּתוֹכֵנוּ וְלֹא רַק אֲנַחְנוּ בְּתוֹכָהּ."
    ];
    const SPEECH_PARTS = [
        {
            quote: "חוסן ושגרה",
            time: "זמן קריאה נינוח: 35 שניות",
            bodyHtml: `
                <p>מורים, הורים ותלמידים יקרים,</p>
                <p>שנת תשפ"ו הסתיימה כשמערכה נוספת עם אירן, "שאגת הארי", קטעה את רצף הלימודים והלחימה בצפון עדיין, לצערנו, נמשכת.</p>
                <p>על אף כל הקשיים והאתגרים צוות ביה"ס והתלמידים <mark>שמרו על חוסן</mark>.</p>
                <p>חוסן שהתבטא בשמירה על <mark>שגרת למידה ופעילות חברתית ערכית</mark> בכל הזדמנות.</p>
            `
        },
        {
            quote: "גאווה בתלמידים",
            time: "זמן קריאה נינוח: 45 שניות",
            bodyHtml: `
                <p>אנו גאים בתלמידינו שבימים אלו מסיימים את בחינות הבגרות האחרונות שלהם לשנה זאת.</p>
                <p>התלמידים בליווי והנחיית הצוות שמרו על <mark>רמת למידה ראויה לציון</mark>.</p>
                <p><mark>לא ויתרו לעצמם ועל עצמם למען העתיד</mark>.</p>
                <p>תעודת הבגרות הלימודית והחברתית הינם צעד ראשון לכניסה לעולם המבוגרים.</p>
                <p>השלמת משימות לימודיות, פעילות חברתית ותרומה לחברה הם הרבה יותר מציונים ותעודות רשמיות, הם <mark>המפתח לרכישת מיומנויות וכישורים אישיים</mark> שיהווה את הבסיס להצלחה עתידית של כל תלמיד ותלמידה.</p>
            `
        },
        {
            quote: "הדרך להצלחה",
            time: "זמן קריאה נינוח: 42 שניות",
            bodyHtml: `
                <p>צוות ביה"ס ואני עשינו כל שביכולתנו על מנת ששנה זאת תהיה <mark>מלאת חוויות והצלחות</mark>.</p>
                <p><mark>גאים בתלמידינו</mark> בתרומתם הערכית והחברתית, לקהילה ואחד לשני.</p>
                <p>גאים בתלמידינו על הישגיהם בתחום הלימודי.</p>
                <p>מברכת את בוגרי מחזור כ"ה שסיימו השנה את הלימודים במערכת החינוך, <mark>עלו והצליחו בכל אשר תיפנו</mark> והסבו גאווה למשפחתכם ולמוריכם.</p>
                <p>בהזדמנות זאת ברצוני להודות לצוות המורים הנפלא של ביה"ס שבכל אתגר שהזמנים מניחים לפתחו <mark>יודע להמציא את עצמו מחדש</mark>, משכלל דרכי הוראה ומשקיע מזמנו למען ההצלחה של כל תלמיד ותלמידה.</p>
            `
        },
        {
            quote: "תודה ותקווה",
            time: "זמן קריאה נינוח: 28 שניות",
            bodyHtml: `
                <p>תודה לכם ההורים על <mark>האמון שאתם נותנים בצוות ביה"ס</mark> בכך שאתם מפקידים בידינו את היקר לכם מכל.</p>
                <p>תודה מיוחדת ליו"ר הנהגת ההורים הגב' דניאלה זיברי הלר על <mark>עבודה משותפת למען הקהילה</mark>.</p>
                <p>על היכולת של להביא את הקולות שלכם הורים ותלמידים על מנת שאנו כארגון נהיה טובים יותר.</p>
                <p>מאחלת לכולנו <mark>קיץ בטוח, שקט ומהנה</mark>.</p>
                <div class="speech-signature">
                    <strong>עטרה בשן</strong>
                    <span>מנהלת קריית החינוך</span>
                </div>
                <button type="button" class="speech-gallery-jump speech-final-cta" onclick="window.launchGalleryTransition?.()">
                    המשיכו לרגעים שעשו לנו את השנה
                </button>
            `
        }
    ];
    const EVENTS = [
        { title: "רגעים, חוויות וזיכרונות משנת הלימודים", media: "image2.png" },
        { title: "רגעים, חוויות וזיכרונות משנת הלימודים", media: "image1.png" },
        { title: "הכנה למסע לפולין", media: "image4.png" },
        { title: "הכנה למסע לפולין", media: "image3.png" },
        { title: "שנתיים למאורעות ה-7 באוקטובר", media: "image5.png" },
        { title: "מיקרוביולוגיה במיטבה", media: "image9.png" },
        { title: "מיקרוביולוגיה במיטבה", media: "image8.png" },
        { title: "חמישה ימים במדים: הגדנ\"ע של שכבת י\"א", media: "image10.png" },
        { title: "שגרירת בולגריה", media: "image12.png" },
        { title: "תלמידות מגמת רפואה בפעילות העשרה", media: "image13.png" },
        { title: "הרצאה במגמת הנדסת תוכנה", media: "image14.png" },
        { title: "תלמידי מגמת מזרחנות", media: "image15.png" },
        { title: "מפגש מרגש במיוחד", media: "image16.png" },
        { title: "פעילות חינוכית מעוררת השראה", media: "image17.png" },
        { title: "הרצאה מרגשת לשכבת י\"א", media: "image18.png" },
        { title: "מגמות טכ\"מ ואלקטרוניקה בפעילות", media: "image19.png" },
        { title: "פעילות תלמידי י\"א בגני הילדים", media: "image20.png" },
        { title: "ערב הורים ויוזמה ערכית", media: "image21.png" },
        { title: "מסורת בית ספרית", media: "image22.png" },
        { title: "רגע של גאווה", media: "image23.png" },
        { title: "מגמת עולם הערבים והאסלאם", media: "image24.png" },
        { title: "מפגש עמ\"ט ומופ\"ת עם מגמת הרפואה", media: "image25.png" },
        { title: "ביקור תלמידי טכ\"ם בחברה מובילה", media: "image26.png" },
        { title: "בוגרת מגמת רפואה שלנו", media: "image27.png" },
        { title: "התרמת דם לזכר איתי יהודה ז\"ל", media: "image28.png" },
        { title: "רגע אביבי בבית הספר", media: "image29.png" },
        { title: "גאווה במנהלת בכנס החינוך הבינלאומי", media: "image30.png" },
        { title: "חינוך פיננסי בשכבה י'", media: "image31.png" },
        { title: "רגעים של עשייה", media: "image33.png" },
        { title: "חג טו בשבט שמח", media: "image35.png" },
        { title: "חג טו בשבט שמח", media: "image34.png" },
        { title: "הרצאה למגמות טכ\"מ ורפואה", media: "image36.png" },
        { title: "חוויה קהילתית סביב שולחן", media: "image37.png" },
        { title: "אמנות, יצירה והשראה", media: "image38.png" },
        { title: "יום פתוח עוצמתי ומרגש", media: "image39.jpeg" },
        { title: "פעילות חווייתית בקבוצות", media: "image40.png" },
        { title: "מפגש תרבויות ולמידה", media: "image41.png" },
        { title: "חדשנות, חשיבה ואתגר", media: "image42.png" },
        { title: "שכבת י\"א", media: "image43.png" },
        { title: "צוות יקר", media: "image44.jpeg" },
        { title: "המסע לפולין", media: "image45.png" },
        { title: "זיכרון והנצחה", media: "image46.png" },
        { title: "כיתת הוותיקים במקיף י'", media: "image47.png" },
        { title: "כל עוד מישהו זוכר אותנו אנחנו חיים", media: "image49.png" },
        { title: "כל עוד מישהו זוכר אותנו אנחנו חיים", media: "image48.png" },
        { title: "תלמידי י\"א", media: "image50.png" },
        { title: "יום זיכרון בבתי העלמין", media: "image51.png" },
        { title: "תלמידות י\"ב", media: "image52.png" },
        { title: "תלמידי כיתות י\"א", media: "image54.jpeg" },
        { title: "תלמידי כיתות י\"א", media: "image53.png" },
        { title: "חג שבועות שמח מבית הספר", media: "image55.png" },
        { title: "רגע של לב", media: "image56.png" },
        { title: "יצירה ואמנות", media: "image57.png" },
        { title: "תערוכת הסיום של מגמת האמנות", media: "image58.png" },
        { title: "חוויות מתערוכת מגמת האמנות", media: "image60.png" },
        { title: "חוויות מתערוכת מגמת האמנות", media: "image59.png" },
        { title: "גאווה בית ספרית", media: "image61.png" },
        { title: "טקס חלוקת התארים במכללה למנהל", media: "image63.png" },
        { title: "טקס חלוקת התארים במכללה למנהל", media: "image62.png" },
        { title: "הכל התחיל במלחמה. אבל מבחינתנו ניצחנו", media: "image64.png" },
        { title: "מסיבת הסיום של כיתת הוותיקים", media: "image65.png" },
        { title: "מחזור כ\"ה שלנו", media: "image66.png" },
        { title: "תעודת הוקרה לתלמידינו הערכיים", media: "image67.png" }
    ];

    function byId(id) {
        return document.getElementById(id);
    }

    function escapeHtml(value) {
        return String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll("\"", "&quot;");
    }

    function cleanTitle(title) {
        const value = String(title || "").trim();
        return /[\u0590-\u05ffA-Za-z0-9]/.test(value) ? value : DEFAULT_TITLE;
    }

    function isVideo(media) {
        return /\.mp4$/i.test(media);
    }

    function eventBlurb(title) {
        const text = cleanTitle(title);
        const rules = [
            ["פולין", "הכנה ומסע זיכרון לפולין."],
            ["7 באוקטובר", "ציון זיכרון למאורעות אוקטובר."],
            ["מיקרוביולוגיה", "למידה והתנסות במעבדות מדע."],
            ["גדנ", "שבוע גדנ\"ע והתנסות צבאית."],
            ["בולגריה", "מפגש עם שגרירת בולגריה."],
            ["רפואה", "העשרה לתלמידי מגמת רפואה."],
            ["תוכנה", "הרצאה וחשיפה לעולם ההייטק."],
            ["הנדסת תוכנה", "מפגש השראה לתלמידי הנדסת תוכנה."],
            ["טכ", "פעילות מגמות טכנולוגיות."],
            ["אלקטרוניקה", "פעילות מגמות טכנולוגיות."],
            ["מזרחנות", "למידה על תרבות ואקטואליה."],
            ["הערבים", "למידה על עולם הערבים והאסלאם."],
            ["גני הילדים", "פעילות נתינה בגני ילדים."],
            ["ערב הורים", "מפגש הורים עם יוזמה ערכית."],
            ["דם", "תרומת דם לזכר איתי יהודה ז\"ל."],
            ["פיננסי", "שיעור מעשי בחינוך פיננסי."],
            ["טו בשבט", "פעילות קהילתית לט\"ו בשבט."],
            ["יום פתוח", "היכרות עם מגמות בית הספר."],
            ["מפגש מרגש", "מפגש ערכי וחברתי בשכבה."],
            ["פעילות חינוכית", "פעילות ערכית לתלמידים."],
            ["הרצאה מרגשת", "הרצאה שכבתית עם מסר ערכי."],
            ["מסורת בית ספרית", "אירוע מסורתי של בית הספר."],
            ["רגע של גאווה", "הישג וגאווה בית ספרית."],
            ["רגע אביבי", "פעילות אביבית בבית הספר."],
            ["כנס החינוך", "ייצוג בית הספר בכנס חינוך."],
            ["גאווה במנהלת", "עטרה בשן בכנס החינוך הבינלאומי, רגע של תעודה וגאווה."],
            ["רגעים של עשייה", "תיעוד של תלמידים וצוות בתוך העשייה היומיומית."],
            ["חוויה קהילתית", "מפגש קהילתי סביב שולחן."],
            ["פעילות חווייתית", "למידה פעילה בקבוצות."],
            ["מפגש תרבויות", "מפגש למידה בין תרבויות."],
            ["חדשנות", "פעילות חשיבה ואתגר."],
            ["צוות יקר", "רגע הוקרה לצוות בית הספר."],
            ["שכבת י\"א", "פעילות שכבתית לתלמידי י\"א."],
            ["תלמידי כיתות י\"א", "פעילות שכבתית לתלמידי י\"א."],
            ["תלמידות י\"ב", "רגע מתוך פעילות תלמידות י\"ב."],
            ["רגע של לב", "רגע של נתינה וחיבור."],
            ["גאווה בית ספרית", "הישג וגאווה של בית הספר."],
            ["הכל התחיל במלחמה", "סיפור סיום שנה של חוסן."],
            ["זיכרון", "טקסי זיכרון והנצחה."],
            ["הנצחה", "טקסי זיכרון והנצחה."],
            ["בתי העלמין", "ביקור וטקסי יום הזיכרון."],
            ["וותיקים", "מפגש בין תלמידים לוותיקים."],
            ["שבועות", "חגיגת שבועות בבית הספר."],
            ["תערוכת הסיום", "תערוכת הסיום של מגמת האמנות."],
            ["חוויות מתערוכת", "רגעים מתוך תערוכת מגמת האמנות."],
            ["יצירה ואמנות", "עבודות תלמידים, צבע והרבה מחשבה."],
            ["אמנות", "פעילות יצירה של תלמידי מגמת האמנות."],
            ["תארים", "טקס חלוקת תארים."],
            ["הוקרה", "הוקרה לתלמידים על עשייה ערכית."],
            ["מחזור", "סיום שנה לבוגרי המחזור."]
        ];
        const match = rules.find(([needle]) => text.includes(needle));
        return match ? match[1] : `${text}: רגע מתועד מתוך השנה.`;
    }

    function eventHumorTitle(title) {
        const text = cleanTitle(title);
        const rules = [
            ["מיקרוביולוגיה", "מעבדה, כפפות וקצת קסם מדעי"],
            ["פולין", "מסע שלא נשאר רק בדרכון"],
            ["גדנ", "חמישה ימים במדים, אפס תירוצים"],
            ["רפואה", "העתיד עם סטטוסקופ"],
            ["תוכנה", "כשקוד פוגש סקרנות"],
            ["מזרחנות", "מבינים את האזור לפני הכותרות"],
            ["גני הילדים", "הגדולים באו, הקטנים ניצחו"],
            ["הורים", "קהילה, יוזמה וקצת וואטסאפ"],
            ["דם", "לב גדול, מחט קטנה"],
            ["פיננסי", "כסף, אחריות ומה שביניהם"],
            ["טו בשבט", "שתיל קטן, חיוך גדול"],
            ["יום פתוח", "רק באנו לראות, נשארנו להתלהב"],
            ["זיכרון", "שקט שמספר סיפור"],
            ["וותיקים", "שיעור חיים בין דורות"],
            ["אמנות", "צבעים שלא ביקשו רשות"],
            ["גאווה במנהלת", "עטרה על הבמה, אנחנו מוחאים כפיים"],
            ["כנס החינוך", "המנהלת שלנו עושה כבוד"],
            ["תארים", "גאווה על הבמה"],
            ["מחזור", "הסיום שהוא התחלה"]
        ];
        const match = rules.find(([needle]) => text.includes(needle));
        return match ? match[1] : text;
    }

    function demoLikes(index) {
        return 101 + ((index * 17) % 50);
    }

    function renderEvents() {
        const wrapper = byId("events-wrapper");
        if (!wrapper) return;

        const seen = new Set();
        const slides = EVENTS.filter((event) => {
            const key = `${event.title}|${event.media}`;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        }).map((event, index) => {
            const title = escapeHtml(cleanTitle(event.title));
            const displayTitle = escapeHtml(eventHumorTitle(event.title));
            const description = escapeHtml(eventBlurb(event.title));
            const src = `assets/${encodeURI(event.media)}`;
            const fallbackSrc = encodeURI(event.media);
            const likes = demoLikes(index);
            const media = isVideo(event.media)
                ? `<video src="${src}" autoplay loop muted playsinline preload="metadata"></video>`
                : `<img src="${src}" alt="${title}" loading="lazy" onerror="this.onerror=function(){this.onerror=null;this.src='school-logo.jpg'};this.src='${fallbackSrc}'">`;
            const backVisual = isVideo(event.media)
                ? `<video class="event-back-visual" src="${src}" autoplay loop muted playsinline preload="metadata"></video>`
                : `<img class="event-back-visual" src="${src}" alt="" loading="lazy" onerror="this.onerror=function(){this.onerror=null;this.src='school-logo.jpg'};this.src='${fallbackSrc}'">`;
            const expandButton = isVideo(event.media) ? "" : `
                <button class="event-expand-btn" type="button" data-full-src="${src}" data-full-title="${title}" aria-label="הגדלת התמונה">
                    <i class="fa-solid fa-up-right-and-down-left-from-center" aria-hidden="true"></i>
                </button>
            `;

            return `
                <div class="swiper-slide event-slide">
                    <article class="event-card-inner" aria-label="${title}" tabindex="0">
                        <div class="event-card-face event-card-front">
                            ${media}
                            ${expandButton}
                            <div class="event-overlay">
                                <p class="event-chip">רגע ${index + 1}</p>
                                <h3 class="event-title">${displayTitle}</h3>
                            </div>
                            <button class="heart-btn" type="button" aria-label="סימון אהבתי">
                                <i class="fa-solid fa-heart" aria-hidden="true"></i>
                                <span class="like-count">${likes}</span>
                            </button>
                        </div>
                        <div class="event-card-face event-card-back">
                            ${backVisual}
                            <div class="event-back-glass">
                                <p class="event-back-label">מה היה כאן?</p>
                                <h3>${displayTitle}</h3>
                                <p>${description}</p>
                                <span class="event-back-hint"><i class="fa-solid fa-rotate-left" aria-hidden="true"></i> לחיצה חוזרת סוגרת</span>
                            </div>
                        </div>
                    </article>
                </div>
            `;
        }).join("");

        wrapper.innerHTML = slides;
    }

    function initSwiper() {
        const target = document.querySelector(".events-swiper");
        if (!target || typeof window.Swiper !== "function") return null;
        const isMobile = window.matchMedia("(max-width: 760px)").matches;

        return new window.Swiper(target, {
            effect: isMobile ? "creative" : "coverflow",
            grabCursor: true,
            centeredSlides: !isMobile,
            slidesPerView: isMobile ? 1 : "auto",
            loop: true,
            speed: isMobile ? 520 : 700,
            creativeEffect: {
                prev: {
                    translate: ["-20%", 0, -110],
                    opacity: 0
                },
                next: {
                    translate: ["20%", 0, -110],
                    opacity: 0
                }
            },
            keyboard: { enabled: true },
            autoplay: {
                delay: isMobile ? 3400 : 2600,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
            },
            coverflowEffect: {
                rotate: 18,
                stretch: 0,
                depth: 120,
                modifier: 1,
                slideShadows: false
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev"
            },
            breakpoints: {
                0: { spaceBetween: 16 },
                760: { spaceBetween: 28 }
            }
        });
    }

    function setupJourneyMusic() {
        const button = byId("music-toggle");
        const host = byId("youtube-music-player");
        const main = byId("main-content");
        const gallery = byId("events-hub");
        if (!button || !host || !main || !gallery) return;

        let player = null;
        let playerReady = false;
        let requested = false;
        let playing = false;
        let hasStarted = false;
        let primedMuted = false;
        let audibleMode = false;
        let pendingAudibleStart = false;
        const hero = byId("hero");
        const ataraQuote = byId("atara-quote");
        const ataraSpeech = byId("atara-speech");
        const gallerySlide = gallery.closest(".principal-slide") || gallery;
        const musicSections = [hero, ataraQuote, ataraSpeech, gallerySlide].filter(Boolean);
        let targetVolume = MUSIC_VOLUME_BY_STAGE[0];

        function setButtonState(state) {
            button.dataset.state = state;
            button.setAttribute("aria-pressed", state === "playing" ? "true" : "false");
        }

        function forceIframeAutoplay() {
            if (!(host instanceof HTMLIFrameElement)) return;
            try {
                const base = host.dataset.baseSrc || `https://www.youtube.com/embed/${MUSIC_VIDEO_ID}?si=SJP6u_e79Ovr-m7f`;
                const url = new URL(base, window.location.href);
                url.searchParams.set("autoplay", "1");
                url.searchParams.set("mute", "0");
                url.searchParams.set("playsinline", "1");
                url.searchParams.set("enablejsapi", "1");
                url.searchParams.set("origin", window.location.origin);
                url.searchParams.set("playlist", MUSIC_PLAYLIST_IDS.join(","));
                url.searchParams.set("loop", "1");
                if (host.src !== url.href) host.src = url.href;
            } catch (error) {
                host.src = `https://www.youtube.com/embed/${MUSIC_VIDEO_ID}?si=SJP6u_e79Ovr-m7f&autoplay=1&mute=0&playsinline=1&enablejsapi=1&playlist=${MUSIC_PLAYLIST_IDS.join(",")}&loop=1`;
            }
        }

        function setMusicVisible(isVisible) {
            button.classList.toggle("is-visible", isVisible);
        }

        function fadeVolumeTo(volume) {
            if (!playerReady || !player || typeof player.getVolume !== "function" || typeof player.setVolume !== "function") return;
            const from = Number(player.getVolume()) || 0;
            const to = Number(volume) || 0;
            const steps = 10;
            let step = 0;
            window.clearInterval(player.__fadeTimer);
            player.__fadeTimer = window.setInterval(() => {
                step += 1;
                const nextVolume = Math.round(from + ((to - from) * step / steps));
                player.setVolume(nextVolume);
                if (step >= steps) {
                    window.clearInterval(player.__fadeTimer);
                }
            }, 180);
        }

        function setJourneyVolume(stage) {
            const index = Math.max(0, Math.min(MUSIC_VOLUME_BY_STAGE.length - 1, Number(stage) || 0));
            targetVolume = MUSIC_VOLUME_BY_STAGE[index];
            if (audibleMode) fadeVolumeTo(targetVolume);
        }

        function primeMutedPlayback() {
            if (primedMuted || !playerReady || !player || typeof player.playVideo !== "function") return;
            try {
                player.seekTo?.(MUSIC_START_SECONDS, true);
                player.setVolume?.(0);
                player.mute?.();
                player.playVideo();
                primedMuted = true;
                hasStarted = true;
                setButtonState("loading");
            } catch (error) {
                primedMuted = false;
            }
        }

        function tryPlay() {
            requested = true;
            pendingAudibleStart = true;
            forceIframeAutoplay();
            if (!playerReady || !player || typeof player.playVideo !== "function") {
                setButtonState("loading");
                return;
            }
            try {
                if (!hasStarted) {
                    player.seekTo?.(MUSIC_START_SECONDS, true);
                    hasStarted = true;
                }
                audibleMode = true;
                player.unMute?.();
                player.setVolume?.(Math.min(targetVolume, 6));
                player.playVideo();
                fadeVolumeTo(targetVolume);
                playing = true;
                setButtonState("playing");
            } catch (error) {
                setButtonState("paused");
            }
        }

        window.startJourneyMusic = tryPlay;
        window.setJourneyMusicStage = setJourneyVolume;
        window.primeJourneyMusic = primeMutedPlayback;

        primeMutedPlayback();

        button.addEventListener("click", () => {
            if (!playerReady || !player) {
                tryPlay();
                return;
            }
            if (playing) {
                player.pauseVideo?.();
                playing = false;
                setButtonState("paused");
                return;
            }
            tryPlay();
        });

        function startFromUserGesture(event) {
            const target = event.target;
            if (!(target instanceof Element)) return;
            if (!target.closest("#scroll-arrow, #atara-quote, #atara-speech, #events-hub")) return;
            tryPlay();
        }

        document.addEventListener("pointerdown", startFromUserGesture, { passive: true });
        document.addEventListener("touchstart", startFromUserGesture, { passive: true });
        document.addEventListener("click", startFromUserGesture, { passive: true });

        const previousReady = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = function onYouTubeIframeAPIReady() {
            if (typeof previousReady === "function") previousReady();
            if (host instanceof HTMLIFrameElement && !host.src.includes("enablejsapi=1")) {
                const url = new URL(host.src);
                url.searchParams.set("enablejsapi", "1");
                url.searchParams.set("origin", window.location.origin);
                host.src = url.href;
            }
            player = new window.YT.Player("youtube-music-player", {
                videoId: MUSIC_VIDEO_ID,
                playerVars: {
                    autoplay: 0,
                    controls: 0,
                    disablekb: 1,
                    fs: 0,
                    loop: 1,
                    modestbranding: 1,
                    origin: window.location.origin,
                    playlist: MUSIC_PLAYLIST_IDS.join(","),
                    rel: 0,
                    start: MUSIC_START_SECONDS
                },
                events: {
                    onReady: () => {
                        playerReady = true;
                        player.seekTo?.(MUSIC_START_SECONDS, true);
                        player.setVolume?.(0);
                        setButtonState("loading");
                        primeMutedPlayback();
                        if (requested || pendingAudibleStart) tryPlay();
                    },
                    onStateChange: (event) => {
                        playing = event.data === window.YT.PlayerState.PLAYING;
                        setButtonState(playing && audibleMode ? "playing" : "loading");
                    }
                }
            });
        };

        if (!document.querySelector("script[data-youtube-api]")) {
            const script = document.createElement("script");
            script.src = "https://www.youtube.com/iframe_api";
            script.dataset.youtubeApi = "true";
            document.head.appendChild(script);
        } else if (window.YT?.Player) {
            window.onYouTubeIframeAPIReady();
        }

        function updateVisibilityFromPosition() {
            const visible = musicSections.some((section) => {
                const rect = section.getBoundingClientRect();
                return rect.top < window.innerHeight * 0.76 && rect.bottom > window.innerHeight * 0.18;
            });
            setMusicVisible(visible);
            if (visible) {
                if (audibleMode) {
                    tryPlay();
                } else {
                    primeMutedPlayback();
                }
            }
        }

        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver(() => {
                updateVisibilityFromPosition();
            }, { threshold: 0.18 });
            musicSections.forEach((section) => observer.observe(section));
        } else {
            setMusicVisible(true);
        }
        window.addEventListener("scroll", updateVisibilityFromPosition, { passive: true });
        window.addEventListener("resize", updateVisibilityFromPosition);
        updateVisibilityFromPosition();
    }

    window.launchGalleryTransition = function launchGalleryTransition() {
        const target = byId("events-hub");
        if (!target) return;
        window.setJourneyMusicStage?.(4);
        window.startJourneyMusic?.();

        document.querySelector(".gallery-transition-veil")?.remove();
        const veil = document.createElement("div");
        veil.className = "gallery-transition-veil";
        veil.innerHTML = `
            <span class="journey-ring" aria-hidden="true"></span>
            <span class="journey-line" aria-hidden="true"></span>
            <strong>יוצאים אל הרגעים</strong>
        `;
        document.body.appendChild(veil);

        window.setTimeout(() => {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 720);
        window.setTimeout(() => {
            veil.classList.add("is-done");
        }, 1220);
        window.setTimeout(() => {
            veil.remove();
        }, 1720);
    };

    function initSpeechCarousel() {
        const card = document.querySelector(".speech-card");
        const quote = byId("speech-quote");
        const body = byId("speech-body");
        const readingTime = byId("speech-reading-time");
        const partLabel = byId("speech-part-label");
        const dots = byId("speech-dots");
        const prev = byId("speech-prev");
        const next = byId("speech-next");
        const collector = byId("reaction-collector");
        if (!card || !quote || !body || !readingTime || !dots) return;

        const pulseClasses = ["pulse-a", "pulse-b", "pulse-c"];
        const speechReactions = Array(SPEECH_PARTS.length).fill(null);
        let activeIndex = 0;

        dots.innerHTML = SPEECH_PARTS.map((_, index) => (
            `<button type="button" class="speech-dot" data-speech-index="${index}" aria-label="חלק ${index + 1}" onclick="window.showSpeechPart(${index})"></button>`
        )).join("");

        function render(index) {
            activeIndex = (index + SPEECH_PARTS.length) % SPEECH_PARTS.length;
            const part = SPEECH_PARTS[activeIndex];
            const pulse = pulseClasses[Math.floor(Math.random() * pulseClasses.length)];

            card.classList.remove("is-switching");
            void card.offsetWidth;
            card.classList.add("is-switching");

            quote.textContent = part.quote;
            quote.classList.remove(...pulseClasses);
            void quote.offsetWidth;
            quote.classList.add(pulse);

            if (partLabel) {
                partLabel.textContent = `חלק ${activeIndex + 1} מתוך ${SPEECH_PARTS.length}`;
            }
            readingTime.textContent = part.time;
            body.innerHTML = part.bodyHtml;
            window.setJourneyMusicStage?.(activeIndex + 1);
            window.startJourneyMusic?.();

            dots.querySelectorAll(".speech-dot").forEach((dot, dotIndex) => {
                dot.classList.toggle("is-active", dotIndex === activeIndex);
                dot.setAttribute("aria-current", dotIndex === activeIndex ? "true" : "false");
            });
            document.querySelectorAll(".reaction-bubble").forEach((button) => {
                button.classList.toggle("is-active", speechReactions[activeIndex] === button.dataset.reaction);
            });
        }

        window.showSpeechPart = render;
        const goPrev = () => render(activeIndex - 1);
        const goNext = () => render(activeIndex + 1);
        const isMobileSpeech = () => window.matchMedia("(max-width: 760px)").matches;
        prev?.addEventListener("click", goPrev);
        next?.addEventListener("click", goNext);
        dots.querySelectorAll(".speech-dot").forEach((dot) => {
            const index = Number(dot.dataset.speechIndex);
            dot.addEventListener("click", () => render(index));
        });
        dots.addEventListener("click", (event) => {
            const dot = event.target.closest(".speech-dot");
            if (!dot) return;
            render(Number(dot.dataset.speechIndex));
        });

        document.querySelectorAll(".reaction-bubble").forEach((button) => {
            button.addEventListener("click", () => {
                const value = button.dataset.reaction || button.textContent.trim();
                speechReactions[activeIndex] = speechReactions[activeIndex] === value ? null : value;
                document.querySelectorAll(".reaction-bubble").forEach((item) => {
                    item.classList.toggle("is-active", speechReactions[activeIndex] === item.dataset.reaction);
                });
                if (speechReactions[activeIndex]) {
                    collectIcon(value, button, collector || card);
                }
            });
        });

        let swipeStartX = 0;
        let swipeStartY = 0;
        let swipeActive = false;
        let swipeMoved = false;
        const startSwipe = (clientX, clientY) => {
            swipeStartX = clientX;
            swipeStartY = clientY;
            swipeActive = true;
            swipeMoved = false;
        };
        const finishSwipe = (clientX, clientY) => {
            if (!swipeActive) return;
            swipeActive = false;
            const deltaX = clientX - swipeStartX;
            const deltaY = clientY - swipeStartY;
            if (Math.abs(deltaX) < 46 || Math.abs(deltaX) < Math.abs(deltaY) * 1.15) return;
            swipeMoved = true;
            if (deltaX > 0) {
                goPrev();
            } else {
                goNext();
            }
        };
        card.addEventListener("pointerdown", (event) => {
            if (event.target.closest("button")) return;
            startSwipe(event.clientX, event.clientY);
        });
        card.addEventListener("pointerup", (event) => finishSwipe(event.clientX, event.clientY));
        card.addEventListener("click", (event) => {
            if (isMobileSpeech() || swipeMoved || event.target.closest("button, a, .reaction-row, .reaction-collector")) return;
            goNext();
        });
        card.addEventListener("pointercancel", () => {
            swipeActive = false;
        });
        card.addEventListener("touchstart", (event) => {
            if (event.target.closest("button")) return;
            const touch = event.touches[0];
            if (touch) startSwipe(touch.clientX, touch.clientY);
        }, { passive: true });
        card.addEventListener("touchend", (event) => {
            const touch = event.changedTouches[0];
            if (touch) finishSwipe(touch.clientX, touch.clientY);
        }, { passive: true });

        render(0);
    }

    function collectIcon(icon, source, target) {
        if (!source || !target) return;
        const sourceRect = source.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();
        const particle = document.createElement("span");
        particle.className = "collect-particle";
        particle.textContent = icon;
        particle.style.setProperty("--from-x", `${sourceRect.left + sourceRect.width / 2}px`);
        particle.style.setProperty("--from-y", `${sourceRect.top + sourceRect.height / 2}px`);
        particle.style.setProperty("--to-x", `${targetRect.left + targetRect.width / 2}px`);
        particle.style.setProperty("--to-y", `${targetRect.top + targetRect.height / 2}px`);
        document.body.appendChild(particle);
        window.setTimeout(() => particle.remove(), 900);

        if (target.id === "reaction-collector") {
            const collected = document.createElement("span");
            collected.textContent = icon;
            target.appendChild(collected);
            while (target.children.length > 8) {
                target.removeChild(target.firstElementChild);
            }
        }
    }

    function setupReadingObserver() {
        const items = document.querySelectorAll(".reading-text");
        if (!items.length) return;

        if (!("IntersectionObserver" in window)) {
            items.forEach((item) => {
                item.style.opacity = "1";
                item.style.transform = "translateY(0)";
            });
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.35 });

        items.forEach((item) => observer.observe(item));
    }

    function runTypewriter() {
        const target = byId("typewriter-container");
        const arrow = byId("scroll-arrow");
        if (!target) return;

        target.classList.add("is-ready");

        if (arrow) {
            window.setTimeout(() => {
                arrow.style.opacity = "1";
            }, 1200);
        }
    }

    function typeIntroPoem(target, onDone) {
        const lines = JOURNEY_QUOTE_LINES;
        target.innerHTML = "";
        let lineIndex = 0;
        let charIndex = 0;

        function ensureLine() {
            if (charIndex === 0) {
                const line = document.createElement("p");
                target.appendChild(line);
            }
        }

        function tick() {
            if (lineIndex >= lines.length) {
                target.classList.remove("is-typing");
                onDone?.();
                return;
            }
            ensureLine();
            const line = target.lastElementChild;
            line.textContent += lines[lineIndex].charAt(charIndex);
            charIndex += 1;
            if (charIndex < lines[lineIndex].length) {
                window.setTimeout(tick, 24);
                return;
            }
            lineIndex += 1;
            charIndex = 0;
            window.setTimeout(tick, 300);
        }

        tick();
    }

    function typeAtaraQuote() {
        const target = byId("atara-typed-quote");
        if (!target || target.dataset.typed === "true") return;
        target.dataset.typed = "true";
        window.setJourneyMusicStage?.(0);
        window.startJourneyMusic?.();
        typeIntroPoem(target, () => {});
    }

    function setupAtaraQuoteTyping() {
        const section = byId("atara-quote");
        if (!section || !byId("atara-typed-quote")) return;
        if (!("IntersectionObserver" in window)) {
            typeAtaraQuote();
            return;
        }
        const observer = new IntersectionObserver((entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) return;
            typeAtaraQuote();
            observer.disconnect();
        }, { threshold: 0.36 });
        observer.observe(section);
    }

    function showMainContent() {
        const main = byId("main-content");
        if (!main) return;

        main.style.display = "block";
        main.style.opacity = "1";
        runTypewriter();
        setupAtaraQuoteTyping();
        setupReadingObserver();

        if (window.eventsSwiper) {
            window.eventsSwiper.update();
            window.eventsSwiper.autoplay.start();
        }
    }

    function setupIntro() {
        const intro = byId("intro-sequence");
        const firstText = byId("intro-text1");
        const button = byId("intro-btn");

        if (!intro || !button) {
            showMainContent();
            return;
        }

        const show = (element) => element && element.classList.add("intro-show");

        window.setTimeout(() => {
            show(firstText);
            typeIntroPoem(firstText, () => show(button));
        }, 180);

        button.addEventListener("click", showMainContent);
        intro.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") showMainContent();
        });
    }

    function setupControls() {
        const main = byId("main-content");
        const arrow = byId("scroll-arrow");
        const goToAtara = () => {
            window.setJourneyMusicStage?.(0);
            window.startJourneyMusic?.();
            byId("atara-quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
        };
        if (arrow && main) {
            arrow.addEventListener("click", goToAtara);
        }

        document.addEventListener("click", (event) => {
            const expand = event.target.closest(".event-expand-btn");
            if (expand) {
                event.preventDefault();
                event.stopPropagation();
                openImageLightbox(expand.dataset.fullSrc, expand.dataset.fullTitle);
                return;
            }

            if (event.target.closest(".image-lightbox-close") || event.target.classList.contains("image-lightbox")) {
                closeImageLightbox();
                return;
            }

            const heart = event.target.closest(".heart-btn");
            if (heart) {
                event.stopPropagation();
                const countEl = heart.querySelector(".like-count");
                const liked = heart.classList.toggle("liked");
                if (countEl) {
                    const current = Number(countEl.textContent) || 0;
                    countEl.textContent = String(current + (liked ? 1 : -1));
                }
                collectIcon("❤️", heart, heart.closest(".event-card-inner"));
                return;
            }

            const card = event.target.closest(".event-card-inner");
            if (card) {
                card.classList.toggle("is-flipped");
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeImageLightbox();
                return;
            }
            if (event.key !== "Enter" && event.key !== " ") return;
            const card = event.target.closest(".event-card-inner");
            if (!card) return;
            event.preventDefault();
            card.classList.toggle("is-flipped");
        });
    }

    function openImageLightbox(src, title) {
        if (!src) return;
        closeImageLightbox();
        const modal = document.createElement("div");
        modal.className = "image-lightbox";
        modal.setAttribute("role", "dialog");
        modal.setAttribute("aria-modal", "true");
        modal.innerHTML = `
            <button class="image-lightbox-close" type="button" aria-label="סגירה">
                <i class="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
            <figure>
                <img src="${src}" alt="${escapeHtml(title || "תמונה מוגדלת")}">
                <figcaption>${escapeHtml(title || "")}</figcaption>
            </figure>
        `;
        document.body.appendChild(modal);
        document.body.classList.add("lightbox-open");
    }

    function closeImageLightbox() {
        document.querySelector(".image-lightbox")?.remove();
        document.body.classList.remove("lightbox-open");
    }

    window.doGTranslate = function doGTranslate(value) {
        if (!value) return;
        const targetLang = String(value).split("|")[1] || "en";
        const url = `https://translate.google.com/translate?sl=iw&tl=${encodeURIComponent(targetLang)}&u=${encodeURIComponent(window.location.href)}`;
        window.open(url, "_blank", "noopener");
    };

    document.addEventListener("DOMContentLoaded", () => {
        renderEvents();
        window.eventsSwiper = initSwiper();
        initSpeechCarousel();
        setupControls();
        setupJourneyMusic();
        setupIntro();
    });
}());
