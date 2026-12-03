import { t, type UnwrapSchema } from 'elysia'

export const RootModel = {
  getQuery: t.Object({
    key: t.String(),
    ip: t.String({ example: '8.8.8.8' }),
    format: t.Optional(t.UnionEnum(['json', 'xml'], { default: undefined })),
    lang: t.Optional(
      t.UnionEnum(
        [
          'ar',
          'cs',
          'da',
          'de',
          'en',
          'es',
          'et',
          'fi',
          'fr',
          'ga',
          'it',
          'ja',
          'ko',
          'ms',
          'nl',
          'pt',
          'ru',
          'sv',
          'tr',
          'vi',
          'zh-cn',
          'zh-tw',
        ],
        { default: undefined },
      ),
    ),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
