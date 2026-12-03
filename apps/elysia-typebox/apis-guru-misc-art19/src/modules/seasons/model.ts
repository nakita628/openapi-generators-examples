import { t, type UnwrapSchema } from 'elysia'

export const SeasonsModel = {
  getSeasonsQuery: t.Object({
    'ids[]': t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    series_id: t.Optional(t.String({ format: 'uuid' })),
    q: t.Optional(t.String()),
    sort: t.Optional(
      t.Array(
        t.UnionEnum(['created_at', 'sort_title', 'title', 'updated_at'], { default: undefined }),
        { default: 'sort_title' },
      ),
    ),
  }),
  getSeasonsByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type SeasonsModel = {
  [k in keyof typeof SeasonsModel]: UnwrapSchema<(typeof SeasonsModel)[k]>
}
