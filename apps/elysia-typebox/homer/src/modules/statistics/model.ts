import { t, type UnwrapSchema } from 'elysia'

export const StatisticsModel = {
  statisticsDatabasesListQuery: t.Object({
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  statisticsMeasurementsListQuery: t.Object({
    db: t.String(),
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  statisticsMetricsListQuery: t.Object({
    db: t.String(),
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  statisticsTagsListQuery: t.Object({
    db: t.String(),
    'page[limit]': t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    'page[cursor]': t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
} as const

export type StatisticsModel = {
  [k in keyof typeof StatisticsModel]: UnwrapSchema<(typeof StatisticsModel)[k]>
}
