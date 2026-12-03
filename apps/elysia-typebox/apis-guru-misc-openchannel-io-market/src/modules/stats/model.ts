import { t, type UnwrapSchema } from 'elysia'

export const StatsModel = {
  postStatsIncrementByFieldParams: t.Object({ field: t.String() }),
  postStatsIncrementByFieldQuery: t.Object({
    appId: t.String(),
    userId: t.Optional(t.String()),
    value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    date: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getStatsSeriesByPeriodByFieldsParams: t.Object({
    period: t.UnionEnum(['day', 'month'], { default: undefined }),
    fields: t.String(),
  }),
  getStatsSeriesByPeriodByFieldsQuery: t.Object({
    start: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    end: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    query: t.Optional(t.String()),
  }),
  getStatsTotalQuery: t.Object({
    fields: t.String(),
    query: t.Optional(t.String()),
    start: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    end: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
} as const

export type StatsModel = { [k in keyof typeof StatsModel]: UnwrapSchema<(typeof StatsModel)[k]> }
