import { t, type UnwrapSchema } from 'elysia'

export const GrammaticalfeaturesModel = {
  getGrammaticalFeaturesBySource_languageParams: t.Object({
    source_language: t.UnionEnum(
      ['en', 'es', 'lv', 'nso', 'zu', 'ms', 'tn', 'ur', 'hi', 'sw', 'de', 'pt', 'ta', 'gu'],
      { default: undefined },
    ),
  }),
  getGrammaticalFeaturesBySource_languageHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
} as const

export type GrammaticalfeaturesModel = {
  [k in keyof typeof GrammaticalfeaturesModel]: UnwrapSchema<(typeof GrammaticalfeaturesModel)[k]>
}
