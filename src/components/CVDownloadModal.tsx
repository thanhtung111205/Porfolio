'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X, Download, FileText } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const CV_FILES = [
  {
    lang: 'vi',
    label: 'Tiếng Việt',
    href: '/cv/CV_GiangThanhTung_VI.pdf',
    fileName: 'CV_GiangThanhTung_VI.pdf',
  },
  {
    lang: 'en',
    label: 'English',
    href: '/cv/CV_GiangThanhTung_EN.pdf',
    fileName: 'CV_GiangThanhTung_EN.pdf',
  },
];

interface CVDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CVDownloadModal({ isOpen, onClose }: CVDownloadModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/60 dark:bg-slate-950/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-modal-title"
        className="relative w-full max-w-md rounded-3xl bg-white dark:bg-[#090d16] border border-slate-200 dark:border-slate-700/80 p-6 sm:p-8 shadow-2xl space-y-5 text-slate-900 dark:text-white"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-cyan-500 transition-colors"
          aria-label={t.hero.cvModalClose}
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1.5 pr-10">
          <h3 id="cv-modal-title" className="text-xl sm:text-2xl font-extrabold tracking-tight">
            {t.hero.cvModalTitle}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">{t.hero.cvModalDesc}</p>
        </div>

        <div className="space-y-3">
          {CV_FILES.map((cv) => (
            <a
              key={cv.lang}
              href={cv.href}
              download={cv.fileName}
              onClick={onClose}
              className="group flex items-center gap-3 p-4 rounded-2xl bg-slate-100 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 hover:border-cyan-500 transition-all hover:scale-[1.02] active:scale-95"
            >
              <FileText className="w-6 h-6 text-purple-500 shrink-0" />
              <span lang={cv.lang} className="flex-1 font-mono font-semibold">
                {cv.label}
              </span>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">PDF</span>
              <Download className="w-5 h-5 text-cyan-500 group-hover:translate-y-0.5 transition-transform" />
            </a>
          ))}
        </div>
      </motion.div>
    </div>,
    document.body
  );
}
