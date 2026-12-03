import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AdvancedStatsOpensSchema } from '../components'

const t = initTRPC.create()

export const clientsRouter = t.router({
  getClientsStats: t.procedure
    .input(
      type({
        start_date: 'string',
        'end_date?': 'string',
        'aggregated_by?': "'day' | 'week' | 'month'",
      }),
    )
    .output(
      type(
        type({
          'date?': type('string').describe('The date that the statistics were gathered.'),
          'stats?': type(
            type({
              'metrics?': AdvancedStatsOpensSchema,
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
  getClientsClientTypeStats: t.procedure
    .input(
      type({
        client_type: "'phone' | 'tablet' | 'webmail' | 'desktop'",
        start_date: 'string',
        'end_date?': 'string',
        'aggregated_by?': "'day' | 'week' | 'month'",
      }),
    )
    .output(
      type(
        type({
          'date?': type('string').describe('The date that the statistics were gathered.'),
          'stats?': type(
            type({
              'metrics?': AdvancedStatsOpensSchema,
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
