import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCancelCapacityReservationRouter = t.router({
  getActionCancelCapacityReservation: t.procedure
    .input(
      type({
        CapacityReservationId: 'string',
        'DryRun?': 'boolean',
        Action: "'CancelCapacityReservation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelCapacityReservation: t.procedure
    .input(type({ Action: "'CancelCapacityReservation'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
