import { t, type UnwrapSchema } from 'elysia'

export const OcrModel = {
  RecognizePrintedTextQuery: t.Object({
    detectOrientation: t.Boolean({ default: true }),
    language: t.Optional(
      t.UnionEnum(
        [
          'unk',
          'zh-Hans',
          'zh-Hant',
          'cs',
          'da',
          'nl',
          'en',
          'fi',
          'fr',
          'de',
          'el',
          'hu',
          'it',
          'ja',
          'ko',
          'nb',
          'pl',
          'pt',
          'ru',
          'es',
          'sv',
          'tr',
          'ar',
          'ro',
          'sr-Cyrl',
          'sr-Latn',
          'sk',
        ],
        { default: 'unk' },
      ),
    ),
  }),
} as const

export type OcrModel = { [k in keyof typeof OcrModel]: UnwrapSchema<(typeof OcrModel)[k]> }
