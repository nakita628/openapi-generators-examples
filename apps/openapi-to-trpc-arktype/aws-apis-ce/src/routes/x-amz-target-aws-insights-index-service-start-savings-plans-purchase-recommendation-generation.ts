import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartSavingsPlansPurchaseRecommendationGenerationRequestSchema,
  StartSavingsPlansPurchaseRecommendationGenerationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationRouter =
  t.router({
    postXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGeneration:
      t.procedure
        .input(StartSavingsPlansPurchaseRecommendationGenerationRequestSchema)
        .output(StartSavingsPlansPurchaseRecommendationGenerationResponseSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
