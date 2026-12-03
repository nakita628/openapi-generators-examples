import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, ReservationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReservedInstancesRouter = t.router({
  getActionDescribeReservedInstances: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'OfferingClass?': "'standard' | 'convertible'",
        'ReservedInstancesId?': type(type(ReservationIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'OfferingType?':
          "'Heavy Utilization' | 'Medium Utilization' | 'Light Utilization' | 'No Upfront' | 'Partial Upfront' | 'All Upfront'",
        Action: "'DescribeReservedInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedInstances: t.procedure
    .input(type({ Action: "'DescribeReservedInstances'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
