import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRecommendationPreferencesRequestSchema,
  DeleteRecommendationPreferencesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesRouter = t.router({
  postXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferences: t.procedure
    .input(DeleteRecommendationPreferencesRequestSchema)
    .output(DeleteRecommendationPreferencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
