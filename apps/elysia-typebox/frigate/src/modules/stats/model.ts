import { t, type UnwrapSchema } from 'elysia'

export const StatsModel = {
  stats_stats_getResponse200: t.Unknown(),
  stats_history_stats_history_getQuery: t.Object({ keys: t.Optional(t.String({ title: 'Keys' })) }),
  stats_history_stats_history_getResponse200: t.Unknown(),
} as const

export type StatsModel = { [k in keyof typeof StatsModel]: UnwrapSchema<(typeof StatsModel)[k]> }
