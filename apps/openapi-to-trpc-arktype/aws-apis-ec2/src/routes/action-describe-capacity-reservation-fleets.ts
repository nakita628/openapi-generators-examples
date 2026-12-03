import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CapacityReservationFleetIdSchema, FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeCapacityReservationFleetsRouter = t.router({
  getActionDescribeCapacityReservationFleets: t.procedure
    .input(
      type({
        'CapacityReservationFleetId?': type(
          type(CapacityReservationFleetIdSchema).and('unknown'),
        ).array(),
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 100',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeCapacityReservationFleets'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCapacityReservationFleets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeCapacityReservationFleets'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
