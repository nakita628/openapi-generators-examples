import { t, type UnwrapSchema } from 'elysia'

export const InflectionsModel = {
  getInflectionsBySource_langByWord_idByFiltersParams: t.Object({
    source_lang: t.UnionEnum(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt'], {
      default: undefined,
    }),
    filters: t.String({ default: 'grammaticalFeatures=singular,past;lexicalCategory=noun' }),
    word_id: t.String({ default: 'swimming' }),
  }),
  getInflectionsBySource_langByWord_idByFiltersHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
} as const

export type InflectionsModel = {
  [k in keyof typeof InflectionsModel]: UnwrapSchema<(typeof InflectionsModel)[k]>
}
