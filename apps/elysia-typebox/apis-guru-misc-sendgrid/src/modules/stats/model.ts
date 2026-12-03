import { t, type UnwrapSchema } from 'elysia'
import { StatsAdvancedGlobalStatsSchema } from '../../components/schemas'

export const StatsModel = {
  GET_statsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    aggregated_by: t.Optional(t.UnionEnum(['day', 'week', 'month'], { default: undefined })),
    start_date: t.String(),
    end_date: t.Optional(t.String()),
  }),
  GET_statsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GET_statsResponse200: t.Array(
    t.Object({
      date: t.String({ description: 'The date the stats were gathered.' }),
      stats: t.Array(t.Object({ metrics: t.Optional(StatsAdvancedGlobalStatsSchema) }), {
        description: 'The individual email activity stats.',
      }),
    }),
  ),
} as const

export type StatsModel = { [k in keyof typeof StatsModel]: UnwrapSchema<(typeof StatsModel)[k]> }
