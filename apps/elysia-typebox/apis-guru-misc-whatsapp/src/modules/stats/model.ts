import { t, type UnwrapSchema } from 'elysia'

export const StatsModel = {
  GetAppStatsQuery: t.Object({ format: t.Optional(t.String()) }),
  GetAppStatsResponse200: t.Object({}),
  GetDbStatsQuery: t.Object({ format: t.Optional(t.String()) }),
  GetDbStatsResponse200: t.Object({}),
} as const

export type StatsModel = { [k in keyof typeof StatsModel]: UnwrapSchema<(typeof StatsModel)[k]> }
