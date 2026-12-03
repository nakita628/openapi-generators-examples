import { initTRPC, TRPCError } from '@trpc/server'
import {
  CancelDataQualityRuleRecommendationRunRequestSchema,
  CancelDataQualityRuleRecommendationRunResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueCancelDataQualityRuleRecommendationRunRouter = t.router({
  postXAmzTargetAWSGlueCancelDataQualityRuleRecommendationRun: t.procedure
    .input(CancelDataQualityRuleRecommendationRunRequestSchema)
    .output(CancelDataQualityRuleRecommendationRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
