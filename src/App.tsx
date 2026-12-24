import { useEffect, useState } from 'react';
import { Check, Copy, Download, Globe, Mail, Printer } from 'lucide-react';

type Lang = 'ar' | 'en';

const PACKAGE_NAME = 'com.aistudio.anamuslim.quranqibla.mhaglm';
const PRIVACY_URL = 'https://snazzy-begonia-d53c30.netlify.app/';
const CONTACT_EMAIL = 'slllaaa43uh@gmail.com';
const LAST_UPDATED_AR = '24 ديسمبر 2026';
const LAST_UPDATED_EN = 'December 24, 2026';

const SECTIONS = [
  { id: 'data-collection', num: '01', ar: 'المعلومات والبيانات', en: 'Information & Data' },
  { id: 'permissions', num: '02', ar: 'الأذونات الحساسة والخدمات', en: 'Sensitive Permissions' },
  { id: 'third-parties', num: '03', ar: 'مزودو الخدمات الخارجيون', en: 'Third-Party Services' },
  { id: 'user-rights', num: '04', ar: 'حقوقك وحذف البيانات', en: 'Rights & Data Deletion' },
  { id: 'security-children', num: '05', ar: 'الأطفال والأمان والتعديلات', en: 'Children, Security & Updates' },
  { id: 'contact', num: '06', ar: 'معلومات التواصل الرسمية', en: 'Contact Information' },
] as const;

function Mono({ children }: { children: string }) {
  return (
    <code
      dir="ltr"
      className="font-mono text-[0.875em] bg-[#f7faf8] border border-[#dce7e1] px-1.5 py-0.5 rounded text-[#064e3b] break-words [unicode-bidi:isolate]"
    >
      {children}
    </code>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get('lang');
      if (urlLang === 'en' || urlLang === 'ar') return urlLang;
      const saved = window.localStorage.getItem('ana_muslim_privacy_lang');
      if (saved === 'en' || saved === 'ar') return saved;
    }
    return 'ar';
  });

  const [activeSection, setActiveSection] = useState<string>('data-collection');
  const [progress, setProgress] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const isAr = lang === 'ar';

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = isAr ? 'rtl' : 'ltr';
    document.title = isAr
      ? 'سياسة الخصوصية — أنا مسلم | Privacy Policy — Ana Muslim'
      : 'Privacy Policy — Ana Muslim | سياسة الخصوصية — أنا مسلم';
    try {
      window.localStorage.setItem('ana_muslim_privacy_lang', lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang, isAr]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight > 0) {
        setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }

      let current = SECTIONS[0].id as string;
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = sec.id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } catch {
        // Ignore fallback failure
      }
      document.body.removeChild(textarea);
    }
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white text-[#0f1e17] flex flex-col">
      {/* Top Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#dce7e1] no-print">
        <div className="max-w-[1180px] mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-lg font-bold tracking-tight text-[#0f1e17] hover:text-[#065f46] transition-colors whitespace-nowrap shrink-0"
          >
            {isAr ? 'أنا مسلم' : 'Ana Muslim'}
          </a>

          <nav
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#3b4f45]"
            aria-label={isAr ? 'أقسام سياسة الخصوصية' : 'Privacy Policy Sections'}
          >
            <a
              href="#data-collection"
              className="hover:text-[#065f46] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'البيانات المجموعة' : 'Data Collected'}
            </a>
            <a
              href="#permissions"
              className="hover:text-[#065f46] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'الأذونات' : 'Permissions'}
            </a>
            <a
              href="#third-parties"
              className="hover:text-[#065f46] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'الخدمات الخارجية' : 'Third Parties'}
            </a>
            <a
              href="#user-rights"
              className="hover:text-[#065f46] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'حقوقك' : 'Your Rights'}
            </a>
            <a
              href="#contact"
              className="hover:text-[#065f46] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {isAr ? 'التواصل' : 'Contact'}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setLang(isAr ? 'en' : 'ar')}
            aria-label={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#065f46] hover:bg-[#064e3b] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
          >
            <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'English' : 'العربية'}</span>
          </button>
        </div>

        {/* Reading progress hairline */}
        <div className="w-full h-[2px] bg-transparent" aria-hidden="true">
          <div
            className="h-full bg-[#047857] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Hero & Metadata Ledger */}
      <section id="top" className="bg-[#f7faf8] border-b border-[#dce7e1] py-12 md:py-14 px-6">
        <div className="max-w-[1180px] mx-auto">
          <div className="flex items-start justify-between gap-8 mb-10">
            <div className="min-w-0">
              <p className="text-[13px] font-semibold tracking-wide text-[#065f46] mb-3">
                {isAr
                  ? 'الوثيقة الرسمية للخصوصية وأمان البيانات'
                  : 'Official Privacy & Data Safety Document'}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.25] text-[#0f1e17] text-balance max-w-[22ch] mb-4">
                {isAr
                  ? 'سياسة الخصوصية لتطبيق أنا مسلم'
                  : 'Privacy Policy for Ana Muslim'}
              </h1>
              <p className="text-base sm:text-[17px] text-[#3b4f45] max-w-[65ch] leading-[1.8]">
                {isAr
                  ? 'نحترم خصوصيتك ونسعى إلى توفير تجربة إسلامية موثوقة وهادئة بأعلى درجات الشفافية. توضح هذه السياسة طبيعة البيانات التي يصل إليها التطبيق، وأسباب طلب الأذونات، وآلية حماية معلوماتك وحقوقك الكاملة وفق متطلبات متجر Google Play.'
                  : 'We respect your privacy and are committed to providing a trustworthy, tranquil Islamic experience with full transparency. This policy explains what data the app accesses, why permissions are requested, and how your information and rights are protected in accordance with Google Play Data Safety requirements.'}
              </p>
            </div>

            {/* Subtle Islamic 8-point geometric Khatam emblem */}
            <svg
              className="hidden md:block shrink-0 text-[#065f46]/90"
              width="96"
              height="96"
              viewBox="0 0 96 96"
              fill="none"
              aria-hidden="true"
            >
              <rect x="20" y="20" width="56" height="56" stroke="currentColor" strokeWidth="1.25" />
              <rect
                x="20"
                y="20"
                width="56"
                height="56"
                transform="rotate(45 48 48)"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <circle cx="48" cy="48" r="16" stroke="currentColor" strokeWidth="1.25" />
              <circle cx="48" cy="48" r="4" fill="currentColor" />
            </svg>
          </div>

          {/* Unboxed 4-cell institutional metadata ledger */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[#c2d6cc] bg-white">
            <div className="p-4 sm:border-e border-b sm:border-b-0 border-[#dce7e1]">
              <dt className="text-xs font-semibold text-[#5c7066] mb-1">
                {isAr ? 'اسم التطبيق' : 'Application Name'}
              </dt>
              <dd className="text-[15px] font-semibold text-[#0f1e17]">
                {isAr ? 'أنا مسلم (Ana Muslim)' : 'Ana Muslim (أنا مسلم)'}
              </dd>
            </div>

            <div className="p-4 lg:border-e border-b lg:border-b-0 border-[#dce7e1]">
              <dt className="text-xs font-semibold text-[#5c7066] mb-1">
                {isAr ? 'معرّف الحزمة' : 'Package Name'}
              </dt>
              <dd dir="ltr" className="text-[13.5px] font-mono font-semibold text-[#0f1e17] break-all">
                {PACKAGE_NAME}
              </dd>
            </div>

            <div className="p-4 sm:border-e border-b sm:border-b-0 border-[#dce7e1]">
              <dt className="text-xs font-semibold text-[#5c7066] mb-1">
                {isAr ? 'تاريخ آخر تحديث' : 'Last Updated'}
              </dt>
              <dd className="text-[15px] font-semibold text-[#0f1e17] tabular-nums">
                {isAr ? LAST_UPDATED_AR : LAST_UPDATED_EN}
              </dd>
            </div>

            <div className="p-4">
              <dt className="text-xs font-semibold text-[#5c7066] mb-1">
                {isAr ? 'التواصل وحذف البيانات' : 'Contact & Data Deletion'}
              </dt>
              <dd dir="ltr" className="text-[13.5px] font-mono font-semibold break-all">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#065f46] hover:text-[#064e3b] hover:underline underline-offset-4"
                >
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="flex-1 w-full max-w-[1180px] mx-auto px-6 py-12 pb-20 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-12 lg:gap-16 items-start">
        {/* Sidebar TOC */}
        <aside className="lg:sticky lg:top-24 pb-6 lg:pb-0 border-b lg:border-b-0 border-[#dce7e1] no-print">
          <p className="text-[13px] font-bold text-[#5c7066] mb-3.5">
            {isAr ? 'فهرس المحتويات' : 'Table of Contents'}
          </p>
          <ul className="flex flex-col gap-1">
            {SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className={`block px-3 py-2 rounded-md text-sm transition-colors ${
                      isActive
                        ? 'bg-[#ecfdf5] text-[#064e3b] font-semibold'
                        : 'text-[#3b4f45] hover:bg-[#f7faf8] hover:text-[#065f46]'
                    }`}
                  >
                    <span className="tabular-nums me-1.5">{sec.num}.</span>
                    <span>{isAr ? sec.ar : sec.en}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-7 pt-5 border-t border-[#dce7e1] flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 w-full min-h-[40px] px-3.5 py-2 text-[13px] font-semibold text-[#0f1e17] bg-white border border-[#c2d6cc] rounded-lg hover:bg-[#f7faf8] hover:border-[#047857] hover:text-[#064e3b] transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'طباعة أو حفظ كـ PDF' : 'Print or Save as PDF'}</span>
            </button>

            <a
              href="/privacy-policy.html"
              download="index.html"
              className="inline-flex items-center justify-center gap-2 w-full min-h-[40px] px-3.5 py-2 text-[13px] font-semibold text-[#065f46] bg-[#f7faf8] border border-[#dce7e1] rounded-lg hover:bg-[#ecfdf5] hover:border-[#047857] transition-colors"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isAr ? 'تحميل ملف HTML لـ Netlify' : 'Download Netlify HTML'}
              </span>
            </a>
          </div>
        </aside>

        {/* Reading Column */}
        <main className="max-w-[74ch] min-w-0">
          {/* SECTION 01 */}
          <section id="data-collection" className="pb-12 mb-12 border-b border-[#dce7e1]">
            <header className="mb-6">
              <span className="block text-[13px] font-bold text-[#047857] tabular-nums mb-1.5">
                01
              </span>
              <h2 className="text-2xl sm:text-[28px] font-bold leading-snug text-[#0f1e17]">
                {isAr
                  ? 'المعلومات والبيانات التي يجمعها التطبيق أو يصل إليها'
                  : 'Information and Data Collected or Accessed'}
              </h2>
            </header>

            <p className="text-[#3b4f45] mb-7 leading-[1.8]">
              {isAr
                ? 'يعتمد تطبيق «أنا مسلم» على مبدأ تقليل البيانات والاعتماد على المعالجة المحلية على جهازك قدر الإمكان. فيما يلي تفصيل واضح لكل فئة بيانات:'
                : 'Ana Muslim is designed around data minimization and on-device processing wherever possible. Below is a clear breakdown of each data category:'}
            </p>

            <div className="flex flex-col">
              <article className="py-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr
                    ? '1.1 الموقع الجغرافي (التقريبي والدقيق)'
                    : '1.1 Location Data (Approximate and Precise)'}
                </h3>
                <div className="text-[15.5px] text-[#3b4f45] leading-[1.85] space-y-2.5">
                  <p>
                    {isAr
                      ? 'يُستخدم الموقع الجغرافي لتحديد مدينتك، وحساب مواقيت الصلاة بدقة، وتحديد اتجاه القبلة الصحيح، وجلب حالة الطقس ومستوى الازدحام في المسجد الحرام (الحرم المكي). في حال تعذّر الحصول على إشارة GPS، قد يُستخدم عنوان بروتوكول الإنترنت (IP) بشكل تقريبي لتحديد المدينة أو الدولة فقط.'
                      : 'Location data is used to determine your city, calculate accurate prayer times, determine Qibla direction, and fetch weather and crowd status at Al-Masjid al-Haram. If GPS is unavailable, your IP address may be used approximately to determine your city or country only.'}
                  </p>
                  <p>
                    <strong className="text-[#0f1e17]">
                      {isAr ? 'التزام الخصوصية: ' : 'Privacy Commitment: '}
                    </strong>
                    {isAr
                      ? 'لا يتم تتبع تحركات المستخدم في الخلفية، ولا يتم بيع بيانات الموقع لأي طرف ثالث.'
                      : 'We do not track user movements in the background, and we never sell location data to third parties.'}
                  </p>
                </div>
              </article>

              <article className="py-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr
                    ? '1.2 حساب المستخدم والمصادقة (اختياري عبر Google Sign-In / Firebase Auth)'
                    : '1.2 User Account & Authentication (Optional via Google Sign-In / Firebase Auth)'}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr
                    ? 'تسجيل الدخول اختياري بالكامل ولا يُشترط لتصفح القرآن أو المواقيت أو القبلة أو الأذكار. يُستخدم تسجيل الدخول فقط عند رغبة المستخدم في المشاركة في التعليقات والتفاعلات على البث المباشر أو إرسال البلاغات. نستخدم معرّف المستخدم (UID) والاسم المختار الظاهر وصورة الملف الشخصي فقط، ولا يُعرض البريد الإلكتروني للعامة إطلاقاً.'
                    : 'Sign-in is completely optional and is not required to access the Quran, prayer times, Qibla, or Adhkar. Sign-in is only used when you choose to participate in live stream comments and reactions or submit reports. We use only your User ID (UID), chosen display name, and profile picture; your email address is never displayed publicly.'}
                </p>
              </article>

              <article className="py-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr ? '1.3 صورة الملف الشخصي' : '1.3 Profile Picture'}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr
                    ? 'عند اختيار المستخدم صورة لحسابه عبر منتقي الصور الرسمي في نظام أندرويد (Android Photo Picker)، يقوم التطبيق بإزالة بيانات الموقع والوصف المضمّنة (EXIF وGPS) محلياً على جهازك قبل رفعها عبر خدمة استضافة الصور (ImgBB) لعرضها مع الحساب.'
                    : 'When you choose a profile picture through the official Android Photo Picker, the app strips embedded location and metadata tags (EXIF/GPS) locally on your device before uploading it via the ImgBB image hosting service to display with your account.'}
                </p>
              </article>

              <article className="py-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr ? (
                    <>
                      1.4 الميكروفون والصوت (<Mono>RECORD_AUDIO</Mono>)
                    </>
                  ) : (
                    <>
                      1.4 Microphone &amp; Audio (<Mono>RECORD_AUDIO</Mono>)
                    </>
                  )}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr ? (
                    <>
                      يُطلب إذن الميكروفون ويُستخدم فقط عند تفعيل المستخدم طوعاً لميزة تتبع التلاوة، أو البحث الصوتي في القرآن الكريم، أو تعليم الصلاة والأذكار بالصوت. تتم معالجة التعرّف الصوتي محلياً بالكامل على جهازك عبر محرك <strong className="text-[#0f1e17]">Vosk</strong> دون إرسال صوتك أو تخزين أي تسجيلات صوتية دائمة لدى المطور.
                    </>
                  ) : (
                    <>
                      Microphone permission is used only when you explicitly activate recitation tracking, Quran voice search, or voice-assisted prayer and Adhkar learning. Speech recognition is processed entirely locally on your device via the <strong className="text-[#0f1e17]">Vosk</strong> engine, without storing permanent audio recordings on developer servers.
                    </>
                  )}
                </p>
              </article>

              <article className="py-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr ? (
                    <>
                      1.5 الذكاء الاصطناعي (<Mono>Firebase AI Logic</Mono>)
                    </>
                  ) : (
                    <>
                      1.5 Artificial Intelligence (<Mono>Firebase AI Logic</Mono>)
                    </>
                  )}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr
                    ? 'عند استخدام المساعد الذكي داخل التطبيق، تُرسل استفسارات المستخدم النصية بشكل مشفّر وآمن لمعالجتها وتوليد الردود الشرعية والإرشادية المناسبة، دون ربطها بملفات تعريف إعلانية.'
                    : 'When using the in-app smart assistant, your text queries are securely transmitted for processing to generate appropriate Islamic and guidance responses, without linking them to advertising profiles.'}
                </p>
              </article>

              <article className="py-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr
                    ? '1.6 التعليقات والبلاغات والتفاعلات'
                    : '1.6 Comments, Reports & Interactions'}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr
                    ? 'تُحفظ تعليقات البث المباشر والتفاعلات (إعجاب/عدم إعجاب) والبلاغات التي يرسلها المستخدم طوعاً في قاعدة بيانات Firebase Firestore. وتُحذف تعليقات البث المباشر دورياً بشكل تلقائي، كما تُستخدم سجلات التحميل أو التحذيرات فقط لمنع إساءة الاستخدام.'
                    : 'Live stream comments, reactions (like/dislike), and reports voluntarily submitted by users are stored in Firebase Firestore. Live stream comments are automatically purged periodically, and upload/warning logs are used solely to prevent abuse.'}
                </p>
              </article>

              <article className="py-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr ? '1.7 بيانات الجلسة والأمان' : '1.7 Session & Security Data'}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr ? (
                    <>
                      يرسل التطبيق معرّف جلسة عشوائياً غير مرتبط بالهوية الشخصية (<Mono>Session ID</Mono>) مع رقم إصدار التطبيق وحالة الاتصال لقياس الاستقرار والأمان عبر <strong className="text-[#0f1e17]">Firebase App Check</strong>.
                    </>
                  ) : (
                    <>
                      The app transmits a random, non-personally identifiable <Mono>Session ID</Mono> along with the app version and connection status to measure stability and security via <strong className="text-[#0f1e17]">Firebase App Check</strong>.
                    </>
                  )}
                </p>
              </article>

              <article className="py-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr ? (
                    <>
                      1.8 المشتريات والدعم الاختياري داخل التطبيق (<Mono>Google Play Billing</Mono>)
                    </>
                  ) : (
                    <>
                      1.8 In-App Purchases &amp; Optional Support (<Mono>Google Play Billing</Mono>)
                    </>
                  )}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr
                    ? 'تتم عمليات الدعم أو التبرع الاختياري بالكامل عبر نظام الفوترة الرسمي لمتجر Google Play، ولا يطّلع التطبيق أو المطور مطلقاً على أي بيانات بنكية أو بطاقات دفع.'
                    : "Optional in-app support or donations are processed entirely through Google Play's official billing system. Neither the app nor the developer ever accesses banking details or payment card information."}
                </p>
              </article>

              <article className="pt-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr ? (
                    <>
                      1.9 الإعلانات والمعرّف الإعلاني (<Mono>AD_ID</Mono>)
                    </>
                  ) : (
                    <>
                      1.9 Advertising &amp; Advertising ID (<Mono>AD_ID</Mono>)
                    </>
                  )}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr ? (
                    <>
                      التطبيق حالياً خالٍ من الإعلانات المزعجة، وتصريح إذن المعرّف الإعلاني (<Mono>com.google.android.gms.permission.AD_ID</Mono>) يُستخدم فقط للتوافق مع خدمات Google Play والأمان والإحصاءات الفنية، ولا نبيع أي بيانات شخصية لأطراف ثالثة.
                    </>
                  ) : (
                    <>
                      The app is currently free of intrusive advertisements. The Advertising ID permission (<Mono>com.google.android.gms.permission.AD_ID</Mono>) is declared solely for Google Play Services compatibility, security, and technical analytics. We never sell personal data to third parties.
                    </>
                  )}
                </p>
              </article>
            </div>

            {/* Data Safety Quick Table */}
            <div className="mt-7 overflow-x-auto border border-[#dce7e1] rounded-lg">
              <table className="w-full border-collapse text-sm text-start">
                <thead>
                  <tr className="bg-[#f7faf8] border-b border-[#c2d6cc]">
                    <th className="px-4 py-3.5 font-bold text-[#0f1e17] text-start whitespace-nowrap">
                      {isAr ? 'نوع البيانات' : 'Data Category'}
                    </th>
                    <th className="px-4 py-3.5 font-bold text-[#0f1e17] text-start whitespace-nowrap">
                      {isAr ? 'الغرض الأساسي' : 'Primary Purpose'}
                    </th>
                    <th className="px-4 py-3.5 font-bold text-[#0f1e17] text-start whitespace-nowrap">
                      {isAr ? 'المعالجة / المشاركة' : 'Processing / Sharing'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dce7e1] text-[#3b4f45]">
                  <tr>
                    <td className="px-4 py-3.5 font-medium text-[#0f1e17]">
                      {isAr ? 'الموقع التقريبي والدقيق' : 'Approximate & Precise Location'}
                    </td>
                    <td className="px-4 py-3.5">
                      {isAr
                        ? 'المواقيت، القبلة، طقس وازدحام الحرم'
                        : 'Prayer times, Qibla, Haramain weather & crowd'}
                    </td>
                    <td className="px-4 py-3.5">
                      {isAr
                        ? 'وقت الاستخدام فقط · لا يُباع ولا يُتبع بالخلفية'
                        : 'In-use only · Never sold or background-tracked'}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-medium text-[#0f1e17]">
                      {isAr ? 'الحساب (اختياري)' : 'Account Info (Optional)'}
                    </td>
                    <td className="px-4 py-3.5">
                      {isAr ? 'التعليقات، التفاعلات، البلاغات' : 'Comments, reactions, reports'}
                    </td>
                    <td className="px-4 py-3.5">
                      {isAr
                        ? 'UID والاسم والصورة فقط · البريد مخفي'
                        : 'UID, display name & photo only · Email hidden'}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-medium text-[#0f1e17]">
                      {isAr ? 'الصوت والميكروفون' : 'Voice & Microphone'}
                    </td>
                    <td className="px-4 py-3.5">
                      {isAr
                        ? 'تتبع التلاوة والبحث الصوتي وتعليم الصلاة'
                        : 'Recitation tracking, voice search & learning'}
                    </td>
                    <td className="px-4 py-3.5">
                      {isAr
                        ? 'معالجة محلية عبر Vosk · دون حفظ دائم'
                        : 'On-device via Vosk · No permanent storage'}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-medium text-[#0f1e17]">
                      {isAr ? 'الصور المختارة' : 'Selected Profile Photo'}
                    </td>
                    <td className="px-4 py-3.5">
                      {isAr ? 'صورة الحساب الشخصي' : 'Profile avatar display'}
                    </td>
                    <td className="px-4 py-3.5">
                      {isAr
                        ? 'إزالة EXIF/GPS محلياً قبل الرفع لـ ImgBB'
                        : 'EXIF/GPS stripped locally before ImgBB upload'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 02 */}
          <section id="permissions" className="pb-12 mb-12 border-b border-[#dce7e1]">
            <header className="mb-6">
              <span className="block text-[13px] font-bold text-[#047857] tabular-nums mb-1.5">
                02
              </span>
              <h2 className="text-2xl sm:text-[28px] font-bold leading-snug text-[#0f1e17]">
                {isAr
                  ? 'الأذونات الحساسة والخدمات بالخلفية وأسباب استخدامها'
                  : 'Sensitive Permissions, Background Services & Purposes'}
              </h2>
            </header>

            <p className="text-[#3b4f45] mb-7 leading-[1.8]">
              {isAr
                ? 'يطلب التطبيق أذونات نظام محددة لضمان عمل الوظائف الدينية والتنبيهات في أوقاتها الدقيقة دون انقطاع:'
                : 'The app requests specific Android permissions solely to ensure religious features and time-critical prayer alerts operate reliably:'}
            </p>

            <div className="flex flex-col">
              <article className="py-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr
                    ? '2.1 الإشعارات والمنبهات الدقيقة والنوافذ المنبثقة وتشغيل الخلفية'
                    : '2.1 Notifications, Exact Alarms, Overlays & Background Playback'}
                </h3>
                <div className="text-[15.5px] text-[#3b4f45] leading-[1.85] space-y-3">
                  <p className="flex flex-wrap gap-1.5 items-center">
                    <Mono>POST_NOTIFICATIONS</Mono>
                    <span aria-hidden="true">·</span>
                    <Mono>SCHEDULE_EXACT_ALARM</Mono>
                    <span aria-hidden="true">·</span>
                    <Mono>USE_FULL_SCREEN_INTENT</Mono>
                    <span aria-hidden="true">·</span>
                    <Mono>SYSTEM_ALERT_WINDOW</Mono>
                    <span aria-hidden="true">·</span>
                    <Mono>WAKE_LOCK</Mono>
                    <span aria-hidden="true">·</span>
                    <Mono>RECEIVE_BOOT_COMPLETED</Mono>
                    <span aria-hidden="true">·</span>
                    <Mono>FOREGROUND_SERVICE</Mono>
                  </p>
                  <p>
                    {isAr
                      ? 'تُستخدم هذه الأذونات مجتمعة للأغراض التالية فقط:'
                      : 'These permissions are used together exclusively for the following purposes:'}
                  </p>
                  <ul className="list-disc ps-5 space-y-1.5">
                    <li>
                      {isAr
                        ? 'تشغيل الأذان في وقته الدقيق، ومنبه الفجر، وتنبيهات ما قبل الصلاة والإقامة.'
                        : 'Playing the Adhan at exact prayer times, the Fajr alarm, and pre-prayer and Iqamah alerts.'}
                    </li>
                    <li>
                      {isAr
                        ? 'تذكير أذكار الصباح والمساء، وسورة الكهف يوم الجمعة، وتذكير الصلاة على النبي ﷺ.'
                        : 'Morning and evening Adhkar alerts, Friday Surah Al-Kahf reminder, and Salawat reminder.'}
                    </li>
                    <li>
                      {isAr
                        ? 'بقاء عداد الصلاة التالي يعمل في الخلفية وإعادة جدولة المنبهات تلقائياً بعد إعادة تشغيل الهاتف.'
                        : 'Keeping the next-prayer countdown active in the background and rescheduling alarms after device reboot.'}
                    </li>
                    <li>
                      {isAr
                        ? 'تشغيل القرآن الكريم والإذاعات الصوتية الإسلامية في الخلفية.'
                        : 'Playing Holy Quran recitations and Islamic audio radio stations in the background.'}
                    </li>
                  </ul>
                </div>
              </article>

              <article className="py-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr ? (
                    <>
                      2.2 تعيين الخلفية (<Mono>SET_WALLPAPER</Mono>)
                    </>
                  ) : (
                    <>
                      2.2 Set Wallpaper (<Mono>SET_WALLPAPER</Mono>)
                    </>
                  )}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr
                    ? 'يُستخدم لتعيين خلفيات إسلامية على شاشة الهاتف بناءً على طلب المستخدم المباشر فقط.'
                    : 'Used solely to set Islamic wallpapers on your phone screen upon your direct manual request.'}
                </p>
              </article>

              <article className="pt-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr ? (
                    <>
                      2.3 التخزين المحلي (<Mono>Local Storage / Room &amp; DataStore</Mono>)
                    </>
                  ) : (
                    <>
                      2.3 Local Storage (<Mono>Room &amp; DataStore</Mono>)
                    </>
                  )}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr
                    ? 'تُحفظ علامات التلاوة، والمفضلة، والسور والتفاسير والأذونات الصوتية المحمّلة، وإعدادات المواقيت، والمنبهات، وعداد التسبيح محلياً على جهاز المستخدم فقط.'
                    : 'Quran bookmarks, favorites, downloaded Surahs, Tafsirs, Adhan audio files, prayer time settings, alarms, and your Tasbih counter are stored locally on your device only.'}
                </p>
              </article>
            </div>
          </section>

          {/* SECTION 03 */}
          <section id="third-parties" className="pb-12 mb-12 border-b border-[#dce7e1]">
            <header className="mb-6">
              <span className="block text-[13px] font-bold text-[#047857] tabular-nums mb-1.5">
                03
              </span>
              <h2 className="text-2xl sm:text-[28px] font-bold leading-snug text-[#0f1e17]">
                {isAr ? 'مزودو الخدمات الخارجيون' : 'Third-Party Service Providers'}
              </h2>
            </header>

            <p className="text-[#3b4f45] mb-6 leading-[1.8]">
              {isAr
                ? 'لتقديم مواقيت الصلاة الدقيقة، والمحتوى الصوتي والمرئي، وخدمات المصادقة والأمان، يستخدم التطبيق الخدمات الموثوقة التالية وفق سياساتها الخاصة:'
                : 'To deliver accurate prayer times, Islamic media, authentication, and security, the app relies on the following trusted services in accordance with their privacy policies:'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-5 bg-[#f7faf8] border border-[#dce7e1] rounded-lg">
                <h3 className="text-[15.5px] font-bold text-[#0f1e17] mb-1.5">
                  {isAr ? 'خدمات Google و Firebase' : 'Google & Firebase Services'}
                </h3>
                <p className="text-sm text-[#3b4f45] mb-3.5">
                  {isAr
                    ? 'المصادقة الاختيارية، قاعدة البيانات، الأمان، المساعد الذكي، والدعم:'
                    : 'Optional authentication, database, security, AI assistant, and billing:'}
                </p>
                <ul className="divide-y divide-[#dce7e1] text-sm font-medium text-[#0f1e17]">
                  <li className="py-2 first:pt-0 last:pb-0">Google Firebase Authentication</li>
                  <li className="py-2 first:pt-0 last:pb-0">Google Cloud Firestore</li>
                  <li className="py-2 first:pt-0 last:pb-0">Firebase App Check</li>
                  <li className="py-2 first:pt-0 last:pb-0">Firebase AI Logic</li>
                  <li className="py-2 first:pt-0 last:pb-0">
                    Google Play Services &amp; Google Play Billing
                  </li>
                </ul>
              </div>

              <div className="p-5 bg-[#f7faf8] border border-[#dce7e1] rounded-lg">
                <h3 className="text-[15.5px] font-bold text-[#0f1e17] mb-1.5">
                  {isAr
                    ? 'المواقيت والطقس والخرائط والوسائط'
                    : 'Prayer Times, Weather, Maps & Media'}
                </h3>
                <p className="text-sm text-[#3b4f45] mb-3.5">
                  {isAr
                    ? 'خدمات حساب المواقيت والطقس والخرائط والتلاوات والبث والصور:'
                    : 'Trusted APIs for prayer times, geocoding, weather, audio, live streams, and media:'}
                </p>
                <ul className="divide-y divide-[#dce7e1] text-sm font-medium text-[#0f1e17]">
                  <li className="py-2 first:pt-0 last:pb-0">Aladhan API · UmmahAPI · Pray.zone</li>
                  <li className="py-2 first:pt-0 last:pb-0">
                    OpenStreetMap (Nominatim) · Open-Meteo · ipwho.is
                  </li>
                  <li className="py-2 first:pt-0 last:pb-0">MP3Quran · EveryAyah</li>
                  <li className="py-2 first:pt-0 last:pb-0">Pexels · Pixabay · ImgBB</li>
                  <li className="py-2 first:pt-0 last:pb-0">YouTube / Haramain Live Streams</li>
                </ul>
              </div>
            </div>
          </section>

          {/* SECTION 04 */}
          <section id="user-rights" className="pb-12 mb-12 border-b border-[#dce7e1]">
            <header className="mb-6">
              <span className="block text-[13px] font-bold text-[#047857] tabular-nums mb-1.5">
                04
              </span>
              <h2 className="text-2xl sm:text-[28px] font-bold leading-snug text-[#0f1e17]">
                {isAr ? 'حقوق المستخدم وحذف البيانات' : 'User Rights & Data Deletion'}
              </h2>
            </header>

            <div className="flex flex-col">
              <article className="py-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr
                    ? '4.1 تعديل الحساب أو حذفه'
                    : '4.1 Account Modification & Deletion'}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr ? (
                    <>
                      يحق للمستخدم تعديل اسمه أو تسجيل الخروج أو حذف حسابه وبياناته المرتبطة به من داخل التطبيق أو عبر التواصل على البريد: <Mono>{CONTACT_EMAIL}</Mono>، ويتم التعامل مع طلبات الحذف خلال مدة معقولة (من 7 إلى 30 يوماً).
                    </>
                  ) : (
                    <>
                      You have the right to edit your display name, sign out, or delete your account and associated data directly from within the app or by contacting us at <Mono>{CONTACT_EMAIL}</Mono>. Deletion requests are processed within a reasonable timeframe (7–30 days).
                    </>
                  )}
                </p>
              </article>

              <article className="pt-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr ? '4.2 إلغاء أذونات الجهاز' : '4.2 Revoking Device Permissions'}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr
                    ? 'يمكن للمستخدم إلغاء أذونات الموقع أو الميكروفون أو الإشعارات في أي وقت من إعدادات جهاز الأندرويد.'
                    : 'You can revoke Location, Microphone, or Notification permissions at any time from your Android device settings.'}
                </p>
              </article>
            </div>
          </section>

          {/* SECTION 05 */}
          <section id="security-children" className="pb-12 mb-12 border-b border-[#dce7e1]">
            <header className="mb-6">
              <span className="block text-[13px] font-bold text-[#047857] tabular-nums mb-1.5">
                05
              </span>
              <h2 className="text-2xl sm:text-[28px] font-bold leading-snug text-[#0f1e17]">
                {isAr
                  ? 'خصوصية الأطفال، أمان البيانات، والتعديلات على السياسة'
                  : "Children's Privacy, Data Security & Policy Updates"}
              </h2>
            </header>

            <div className="flex flex-col">
              <article className="py-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr ? '5.1 خصوصية الأطفال' : "5.1 Children's Privacy"}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr
                    ? 'لا يجمع التطبيق عمداً بيانات شخصية من الأطفال دون سن 13 عاماً (أو السن القانوني المعمول به). في حال قدّم طفل بيانات شخصية عبر ميزات الحساب الاختيارية، يمكن لولي الأمر التواصل معنا عبر البريد لحذفها فوراً.'
                    : 'The app does not knowingly collect personal information from children under 13 (or the applicable legal age). If a parent or guardian believes a child has provided personal data through optional account features, please contact us for immediate removal.'}
                </p>
              </article>

              <article className="py-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr ? '5.2 أمان البيانات والتشفير عبر HTTPS' : '5.2 Data Security & HTTPS Encryption'}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr
                    ? 'تُشفّر جميع الاتصالات الشبكية عبر بروتوكول HTTPS/TLS، كما تُزال بيانات الموقع (EXIF/GPS) من صور الملف الشخصي محلياً قبل الرفع، وتُعالج الأوامر الصوتية محلياً عبر محرك Vosk دون تخزين تسجيلات صوتية على خوادم خارجية.'
                    : 'All network transmissions are encrypted via HTTPS/TLS. Profile photo EXIF/GPS metadata is stripped locally before upload, and speech recognition is processed locally via the Vosk engine without storing audio recordings on external servers.'}
                </p>
              </article>

              <article className="pt-5 border-t border-[#dce7e1]">
                <h3 className="text-[17px] font-bold text-[#0f1e17] mb-2">
                  {isAr ? '5.3 التعديلات على السياسة' : '5.3 Changes to This Policy'}
                </h3>
                <p className="text-[15.5px] text-[#3b4f45] leading-[1.85]">
                  {isAr ? (
                    <>
                      قد نقوم بتحديث سياسة الخصوصية هذه عند الحاجة، وسيتم نشر النسخة المحدّثة على الرابط الرسمي (<Mono>{PRIVACY_URL}</Mono>) مع تعديل تاريخ «آخر تحديث» في أعلى هذه الصفحة.
                    </>
                  ) : (
                    <>
                      We may update this Privacy Policy from time to time. Any updates will be published at our official URL (<Mono>{PRIVACY_URL}</Mono>) with a revised "Last Updated" date at the top of this page.
                    </>
                  )}
                </p>
              </article>
            </div>
          </section>

          {/* SECTION 06 */}
          <section id="contact">
            <header className="mb-6">
              <span className="block text-[13px] font-bold text-[#047857] tabular-nums mb-1.5">
                06
              </span>
              <h2 className="text-2xl sm:text-[28px] font-bold leading-snug text-[#0f1e17]">
                {isAr ? 'معلومات التواصل' : 'Contact Information'}
              </h2>
            </header>

            <p className="text-[#3b4f45] mb-6 leading-[1.8]">
              {isAr
                ? 'لأي استفسار حول سياسة الخصوصية أو لتقديم طلب حذف بيانات الحساب، يُرجى التواصل عبر البريد الإلكتروني الرسمي التالي:'
                : 'For any privacy inquiries or account data deletion requests, please contact us via our official support email:'}
            </p>

            <div className="p-6 bg-[#f7faf8] border border-[#c2d6cc] rounded-xl flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#5c7066] mb-1">
                  {isAr ? 'البريد الإلكتروني الرسمي للمطور' : 'Official Developer Email'}
                </p>
                <p dir="ltr" className="font-mono text-base font-bold text-[#0f1e17]">
                  {CONTACT_EMAIL}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Ana%20Muslim%20Privacy%20%2F%20Data%20Deletion%20Request`}
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#065f46] hover:bg-[#064e3b] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'إرسال رسالة بريد' : 'Send Email'}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-white border border-[#c2d6cc] hover:border-[#047857] text-[#0f1e17] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {copied
                      ? isAr
                        ? 'تم النسخ'
                        : 'Copied'
                      : isAr
                        ? 'نسخ البريد'
                        : 'Copy Email'}
                  </span>
                </button>
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Institutional Footer */}
      <footer className="border-t border-[#dce7e1] bg-[#f7faf8] py-8 px-6 text-sm text-[#5c7066]">
        <div className="max-w-[1180px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <p>
            {isAr
              ? '© 2026 تطبيق أنا مسلم (Ana Muslim) · جميع الحقوق محفوظة'
              : '© 2026 Ana Muslim Application · All Rights Reserved'}
          </p>
          <a
            href={PRIVACY_URL}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="font-mono text-xs text-[#065f46] hover:text-[#064e3b] hover:underline underline-offset-4"
          >
            {PRIVACY_URL}
          </a>
        </div>
      </footer>
    </div>
  );
}
