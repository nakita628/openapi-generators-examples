import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCancelReservedInstancesListingRouter = t.router({
  getActionCancelReservedInstancesListing: t.procedure
    .input(
      type({
        ReservedInstancesListingId: 'string',
        Action: "'CancelReservedInstancesListing'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelReservedInstancesListing: t.procedure
    .input(type({ Action: "'CancelReservedInstancesListing'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
