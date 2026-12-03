import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StatsAdvancedGlobalStatsSchema } from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'aggregated_by?': "'day' | 'week' | 'month'",
        start_date: 'string',
        'end_date?': 'string',
      }),
    )
    .output(
      type(
        type({
          date: type('string').describe('The date the stats were gathered.'),
          stats: type(type({ 'metrics?': StatsAdvancedGlobalStatsSchema }))
            .array()
            .describe('The individual email activity stats.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
