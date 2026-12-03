import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteCapacityReservationInputSchema,
  DeleteCapacityReservationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaDeleteCapacityReservationRouter = t.router({
  postXAmzTargetAmazonAthenaDeleteCapacityReservation: t.procedure
    .input(DeleteCapacityReservationInputSchema)
    .output(DeleteCapacityReservationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
