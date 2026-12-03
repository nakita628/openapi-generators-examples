import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AdvancedStatsClicksSchema } from '../components'

const t = initTRPC.create()

export const browsersRouter = t.router({
  getBrowsersStats: t.procedure
    .input(
      type({
        'browsers?': 'string',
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
          'date?': type('string').describe('The date that the statistics were gathered.'),
          'stats?': type(
            type({
              'metrics?': AdvancedStatsClicksSchema,
              'name?': type('string').describe('The name of the specific segmentation.'),
              'type?': type('string').describe('The type of segmentation.'),
            }),
          )
            .array()
            .describe('The list of statistics.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
