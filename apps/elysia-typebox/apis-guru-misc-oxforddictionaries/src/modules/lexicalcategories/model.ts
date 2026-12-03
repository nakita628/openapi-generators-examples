import { t, type UnwrapSchema } from 'elysia'

export const LexicalcategoriesModel = {
  getLexicalcategoriesByLanguageParams: t.Object({
    language: t.UnionEnum(
      [
        'es',
        'en',
        'lv',
        'nso',
        'zu',
        'ms',
        'id',
        'tn',
        'ur',
        'hi',
        'sw',
        'ro',
        'de',
        'pt',
        'ta',
        'gu',
      ],
      { default: undefined },
    ),
  }),
  getLexicalcategoriesByLanguageHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
} as const

export type LexicalcategoriesModel = {
  [k in keyof typeof LexicalcategoriesModel]: UnwrapSchema<(typeof LexicalcategoriesModel)[k]>
}
