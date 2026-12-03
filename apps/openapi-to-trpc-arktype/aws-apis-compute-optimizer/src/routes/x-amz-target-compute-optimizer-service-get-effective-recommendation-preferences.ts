import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetEffectiveRecommendationPreferencesRequestSchema,
  GetEffectiveRecommendationPreferencesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesRouter =
  t.router({
    postXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferences: t.procedure
      .input(GetEffectiveRecommendationPreferencesRequestSchema)
      .output(GetEffectiveRecommendationPreferencesResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
