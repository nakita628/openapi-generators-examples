import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartDataQualityRuleRecommendationRunRequestSchema,
  StartDataQualityRuleRecommendationRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartDataQualityRuleRecommendationRunRouter = t.router({
  postXAmzTargetAWSGlueStartDataQualityRuleRecommendationRun: t.procedure
    .input(StartDataQualityRuleRecommendationRunRequestSchema)
    .output(StartDataQualityRuleRecommendationRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
