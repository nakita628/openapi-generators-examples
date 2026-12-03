import { t, type UnwrapSchema } from 'elysia'

export const StatsModel = {
  getUserStatsParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getUserPopularPairsParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getUserProjectStatsParams: t.Object({
    userId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type StatsModel = { [k in keyof typeof StatsModel]: UnwrapSchema<(typeof StatsModel)[k]> }
