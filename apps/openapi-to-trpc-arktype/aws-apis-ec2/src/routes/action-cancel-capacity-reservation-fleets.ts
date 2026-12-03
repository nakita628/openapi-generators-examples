import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CapacityReservationFleetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionCancelCapacityReservationFleetsRouter = t.router({
  getActionCancelCapacityReservationFleets: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        CapacityReservationFleetId: type(
          type(CapacityReservationFleetIdSchema).and('unknown'),
        ).array(),
        Action: "'CancelCapacityReservationFleets'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCancelCapacityReservationFleets: t.procedure
    .input(type({ Action: "'CancelCapacityReservationFleets'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
