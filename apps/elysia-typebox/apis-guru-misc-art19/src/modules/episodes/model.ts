import { t, type UnwrapSchema } from 'elysia'

export const EpisodesModel = {
  getEpisodesQuery: t.Object({
    'ids[]': t.Optional(t.Array(t.String({ format: 'uuid' }), { uniqueItems: true })),
    'page[number]': t.Integer({ minimum: 1, maximum: 9007199254740991 }),
    'page[size]': t.Integer({ minimum: 1, maximum: 100 }),
    included_in_inventory_calendar: t.Optional(t.String({ format: 'uuid' })),
    month: t.Optional(t.String()),
    published: t.Optional(t.Boolean()),
    q: t.Optional(t.String()),
    released_after: t.Optional(t.Date()),
    released_before: t.Optional(t.Date()),
    rss: t.Optional(t.Boolean()),
    season_id: t.Optional(t.String({ format: 'uuid' })),
    series_id: t.Optional(t.String({ format: 'uuid' })),
    sort: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'created_at',
            'earliest_released_at',
            'released_at',
            'released_or_created_at',
            'sort_title',
            'title',
            'updated_at',
          ],
          { default: undefined },
        ),
        { default: 'sort_title' },
      ),
    ),
    year: t.Optional(t.String()),
  }),
  getEpisodesByIdParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getEpisodesByIdNext_siblingParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getEpisodesByIdNext_siblingQuery: t.Object({ rss: t.Optional(t.Boolean()) }),
  getEpisodesByIdPrevious_siblingParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getEpisodesByIdPrevious_siblingQuery: t.Object({ rss: t.Optional(t.Boolean()) }),
} as const

export type EpisodesModel = {
  [k in keyof typeof EpisodesModel]: UnwrapSchema<(typeof EpisodesModel)[k]>
}
