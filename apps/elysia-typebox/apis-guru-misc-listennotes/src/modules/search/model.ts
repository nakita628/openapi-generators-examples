import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  searchQuery: t.Object({
    q: t.String({ examples: ['star wars'] }),
    sort_by_date: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { examples: [0], default: 0 }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    type: t.Optional(
      t.UnionEnum(['episode', 'podcast', 'curated'], { examples: ['episode'], default: 'episode' }),
    ),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [0], default: 0 })),
    len_min: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [10], default: 0 })),
    len_max: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [30] })),
    episode_count_min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    episode_count_max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    update_freq_min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    update_freq_max: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    genre_ids: t.Optional(t.String({ examples: ['68,82'] })),
    published_before: t.Optional(
      t.Integer({ maximum: 9007199254740991, examples: [1580172454000] }),
    ),
    published_after: t.Optional(
      t.Integer({ maximum: 9007199254740991, examples: [0], default: 0 }),
    ),
    only_in: t.Optional(
      t.String({ examples: ['title,description'], default: 'title,description,author,audio' }),
    ),
    language: t.Optional(t.String({ examples: ['English'] })),
    region: t.Optional(t.String({ examples: [''] })),
    ocid: t.Optional(t.String()),
    ncid: t.Optional(t.String()),
    safe_mode: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { examples: [0], default: 0 }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    unique_podcasts: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { examples: [0], default: 0 }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  searchHeaders: t.Object({ 'x-listenapi-key': t.String() }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
