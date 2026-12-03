import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  getSearchBySource_search_languageParams: t.Object({
    source_search_language: t.UnionEnum(['en', 'es', 'hi', 'lv', 'sw', 'ta', 'gu'], {
      default: undefined,
    }),
  }),
  getSearchBySource_search_languageQuery: t.Object({
    q: t.Optional(t.String({ default: 'eye' })),
    prefix: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
    regions: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  getSearchBySource_search_languageHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
  getSearchBySourceSearchLanguageTranslationsByTargetSearchLanguageParams: t.Object({
    source_search_language: t.UnionEnum(
      ['en', 'es', 'nso', 'zu', 'ms', 'id', 'tn', 'ur', 'de', 'pt'],
      { default: undefined },
    ),
    target_search_language: t.UnionEnum(['es', 'nso', 'zu', 'ms', 'id', 'tn', 'ro', 'de', 'pt'], {
      default: undefined,
    }),
  }),
  getSearchBySourceSearchLanguageTranslationsByTargetSearchLanguageQuery: t.Object({
    q: t.Optional(t.String({ default: 'eye' })),
    prefix: t.Optional(t.UnionEnum(['false', 'true'], { default: 'false' })),
    regions: t.Optional(t.String()),
    limit: t.Optional(t.String()),
    offset: t.Optional(t.String()),
  }),
  getSearchBySourceSearchLanguageTranslationsByTargetSearchLanguageHeaders: t.Object({
    app_id: t.String({ default: '5037d509' }),
    app_key: t.String({ default: '4dc1aebaa63721f0f8e79a55e2514bc7' }),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
