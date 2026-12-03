import { t, type UnwrapSchema } from 'elysia'

export const WordlistModel = {
  getWordlistBySource_langByFilters_advancedParams: t.Object({
    source_lang: t.UnionEnum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu'], { default: undefined }),
    filters_advanced: t.String({ default: 'registers=Rare;domains=Art' }),
  }),
  getWordlistBySource_langByFilters_advancedQuery: t.Object({
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  getWordlistBySource_langByFilters_advancedHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
} as const

export type WordlistModel = {
  [k in keyof typeof WordlistModel]: UnwrapSchema<(typeof WordlistModel)[k]>
}
