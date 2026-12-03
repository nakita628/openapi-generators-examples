import { t, type UnwrapSchema } from 'elysia'

export const SeriesModel = {
  getSeriesQuery: t.Object({
    'ids[]': t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    ad_rep_account_id: t.Optional(t.String({ format: 'uuid' })),
    network_id: t.Optional(t.String({ format: 'uuid' })),
    q: t.Optional(t.String()),
    sort: t.Optional(
      t.Array(
        t.UnionEnum(['created_at', 'episode_released_at', 'sort_title', 'title', 'updated_at'], {
          default: undefined,
        }),
        { default: 'sort_title' },
      ),
    ),
  }),
  getSeriesByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type SeriesModel = { [k in keyof typeof SeriesModel]: UnwrapSchema<(typeof SeriesModel)[k]> }
