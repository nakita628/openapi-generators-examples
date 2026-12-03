import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetReservationPurchaseRecommendationRequestSchema,
  GetReservationPurchaseRecommendationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationRouter = t.router(
  {
    postXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendation: t.procedure
      .input(GetReservationPurchaseRecommendationRequestSchema)
      .output(GetReservationPurchaseRecommendationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
