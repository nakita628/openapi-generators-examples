import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetReservationUtilizationRequestSchema,
  GetReservationUtilizationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetReservationUtilizationRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceGetReservationUtilization: t.procedure
    .input(GetReservationUtilizationRequestSchema)
    .output(GetReservationUtilizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
