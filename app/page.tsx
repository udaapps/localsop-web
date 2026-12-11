import React from "react";

const GUMROAD_URL = "https://wudara.gumroad.com/l/vjgvas";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 antialiased">
      {/* Top Bar */}
      <header className="border-b border-slate-800/80 bg-slate-950/90 sticky top-0 z-20 backdrop-blur">
        <div className="max-w-5xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span>LocalSOP</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-800 text-sky-400 border border-slate-700">
              100% Local
            </span>
          </div>
          <a
            href={GUMROAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition"
          >
            Claim Founding Pass ($39)
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-5 pt-16 pb-12 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-emerald-400 mb-6">
          <span>Zero Cloud Uploads</span>
          <span className="text-slate-600">•</span>
          <span>Works in Airplane Mode</span>
          <span className="text-slate-600">•</span>
          <span>25 Founding Seats Max</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
          Stop Paying $85/mo for Scribe&apos;s 5-Seat Floor — And Stop Uploading Client PII to the Cloud.
        </h1>

        <p className="mt-5 text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          <strong className="text-white">LocalSOP</strong> is a 100% browser-local Chrome Extension that records your clicks into step-by-step SOP guides while automatically blurring emails, API keys, phone numbers, and dollar figures{" "}
          <span className="text-sky-400 font-medium">inside the DOM milliseconds before the screenshot is captured.</span>
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={GUMROAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-base hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/20"
          >
            Get Founding Lifetime Pass — $39 Once
          </a>
          <a
            href="#demo"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 font-semibold text-base hover:bg-slate-800 transition"
          >
            Watch 60s Zero-Network Demo
          </a>
        </div>

        <p className="mt-4 text-xs text-slate-400">
          Early access build delivers Dec 25, 2026 • 14-day 100% no-questions-asked refund guarantee
        </p>
      </section>

      {/* Demo Video Section */}
      <section id="demo" className="max-w-4xl mx-auto px-5 py-8">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs text-slate-400">
            <span className="font-mono text-sky-400">Chrome DevTools → Network Tab: 0 Requests</span>
            <span>Pre-Capture DOM Auto-Blur in Action</span>
          </div>

          {/* Demo video record කළාම public/demo.mp4 දාලා පහළ video tag එක uncomment කරලා placeholder div එක අයින් කරන්න */}
          {/*
          <video
            src="/demo.mp4"
            autoPlay
            muted
            loop
            playsInline
            controls
            className="w-full rounded-xl border border-slate-800"
          />
          */}
          <div className="aspect-video w-full rounded-xl bg-slate-950 border border-dashed border-slate-700 flex flex-col items-center justify-center p-6 text-center">
            <p className="text-sm font-semibold text-slate-200">
              60-Second Airplane-Mode Demo Video
            </p>
            <p className="text-xs text-slate-400 mt-1 max-w-md">
              Shows live CRM clicks automatically blurring emails, API keys, and billing totals in the DOM before capture with 0 outbound network requests.
            </p>
          </div>
        </div>
      </section>

      {/* Why Switch (Problem vs Solution) */}
      <section className="max-w-5xl mx-auto px-5 py-14">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-white mb-10">
          Built for MSPs, IT Ops &amp; Consultants Who Can&apos;t Leak Client Data
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">
            <div className="text-emerald-400 font-mono text-xs font-semibold mb-2">01 / PRE-CAPTURE SHIELD</div>
            <h3 className="text-lg font-bold text-white mb-2">Redacted Before Pixels Exist</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Emails, SSNs, Bearer/API keys, phone numbers, and currency totals are blurred directly in the DOM before the screenshot is snapped — plus one-click manual blur for custom fields.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">
            <div className="text-sky-400 font-mono text-xs font-semibold mb-2">02 / ZERO CLOUD STORAGE</div>
            <h3 className="text-lg font-bold text-white mb-2">0 Bytes Leave Your Browser</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              No background autocapture spies. No third-party servers storing client dashboards. Open Chrome DevTools Network tab and verify 0 outbound requests yourself.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">
            <div className="text-amber-400 font-mono text-xs font-semibold mb-2">03 / PORTABLE EXPORTS</div>
            <h3 className="text-lg font-bold text-white mb-2">Own Your SOP Files Forever</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Export clean white-label PDFs with your agency logo, Notion/Obsidian/Confluence-ready Markdown + images ZIP, or standalone single-file HTML guides.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Comparison */}
      <section className="max-w-4xl mx-auto px-5 py-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-white mb-8">
          How LocalSOP Compares
        </h2>

        <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-900 text-slate-300">
              <tr>
                <th className="py-3.5 px-4">Feature</th>
                <th className="py-3.5 px-4 text-emerald-400 font-bold">LocalSOP ($39 Once)</th>
                <th className="py-3.5 px-4 text-slate-400">Scribe / Tango</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300">
              <tr>
                <td className="py-3.5 px-4 font-medium text-white">Year-1 Cost (Solo / Small Team)</td>
                <td className="py-3.5 px-4 text-emerald-400 font-semibold">$39 one-time (or $29/mo flat 5 seats)</td>
                <td className="py-3.5 px-4 text-slate-400">$300 – $1,020/yr (5-seat floor)</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-medium text-white">Auto PII Redaction</td>
                <td className="py-3.5 px-4 text-emerald-400 font-semibold">Included (Pre-Capture DOM)</td>
                <td className="py-3.5 px-4 text-slate-400">Enterprise tier only</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-medium text-white">Cloud Data Uploads</td>
                <td className="py-3.5 px-4 text-emerald-400 font-semibold">None (100% Local IndexedDB)</td>
                <td className="py-3.5 px-4 text-slate-400">Uploaded to vendor servers</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-medium text-white">White-Label PDF &amp; Markdown</td>
                <td className="py-3.5 px-4 text-emerald-400 font-semibold">Included, Unwatermarked</td>
                <td className="py-3.5 px-4 text-slate-400">Locked behind Pro/Enterprise</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Founding Offer Box */}
      <section className="max-w-3xl mx-auto px-5 py-14">
        <div className="rounded-3xl border border-emerald-500/40 bg-gradient-to-b from-slate-900 to-slate-950 p-8 sm:p-10 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Founding Batch — Strictly Limited to 25 Seats
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-white">
            Founding Lifetime Pass
          </h2>
          <div className="mt-4 flex items-baseline justify-center gap-2">
            <span className="text-5xl font-extrabold text-white">$39</span>
            <span className="text-slate-400 text-sm">one-time payment</span>
          </div>

          <ul className="mt-6 space-y-2.5 text-sm text-slate-300 text-left max-w-md mx-auto">
            <li>✓ 100% Local Processing (0 bytes uploaded, works offline)</li>
            <li>✓ Pre-Capture Auto-Blur PII Shield + Manual Click-to-Blur</li>
            <li>✓ White-Label PDF, Notion Markdown ZIP &amp; Standalone HTML</li>
            <li>✓ Unlimited Local Guides &amp; All v1.x Updates Included</li>
            <li>✓ Early Access Delivery on December 25, 2026</li>
          </ul>

          <div className="mt-8">
            <a
              href={GUMROAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-500 text-slate-950 font-bold text-base hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/20"
            >
              Reserve 1 of 25 Founding Seats ($39) →
            </a>
          </div>

          <p className="mt-4 text-xs text-slate-400 max-w-md mx-auto">
            Need a team license? Lock in our upcoming <strong>$29/mo Flat 5-Seat Team Plan</strong> (no per-seat bloat) by replying to your receipt or reaching out after reserving.
          </p>
          <p className="mt-2 text-xs text-emerald-400/90">
            14-Day 100% No-Questions-Asked Refund Guarantee if undelivered or not a fit.
          </p>
        </div>
      </section>

      <footer className="border-t border-slate-900 py-8 text-center text-xs text-slate-500">
        LocalSOP — Browser-Local, Zero-Server SOP Documentation • Built for Privacy-First Teams
      </footer>
    </main>
  );
}