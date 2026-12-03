import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PriceScheduleSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateReservedInstancesListingRouter = t.router({
  getActionCreateReservedInstancesListing: t.procedure
    .input(
      type({
        ClientToken: 'string',
        InstanceCount: 'number.integer',
        PriceSchedules: type(type(PriceScheduleSpecificationSchema).and('unknown')).array(),
        ReservedInstancesId: 'string',
        Action: "'CreateReservedInstancesListing'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateReservedInstancesListing: t.procedure
    .input(type({ Action: "'CreateReservedInstancesListing'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
