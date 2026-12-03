import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CapacityReservationIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeCapacityReservationsRouter = t.router({
  getActionDescribeCapacityReservations: t.procedure
    .input(
      type({
        'CapacityReservationId?': type(type(CapacityReservationIdSchema).and('unknown')).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeCapacityReservations'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCapacityReservations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeCapacityReservations'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
