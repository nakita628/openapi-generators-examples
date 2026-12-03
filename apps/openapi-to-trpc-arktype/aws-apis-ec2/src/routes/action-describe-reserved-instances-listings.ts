import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeReservedInstancesListingsRouter = t.router({
  getActionDescribeReservedInstancesListings: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'ReservedInstancesId?': 'string',
        'ReservedInstancesListingId?': 'string',
        Action: "'DescribeReservedInstancesListings'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedInstancesListings: t.procedure
    .input(type({ Action: "'DescribeReservedInstancesListings'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
