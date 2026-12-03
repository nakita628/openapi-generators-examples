import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  searchQuery: t.Object({
    term: t.String(),
    include: t.Optional(
      t.Array(t.UnionEnum(['tv', 'movies', 'people', 'other'], { default: undefined })),
    ),
    group: t.Optional(t.Boolean()),
    max_results: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 50, default: 20 })),
    max_rating: t.Optional(t.String()),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
