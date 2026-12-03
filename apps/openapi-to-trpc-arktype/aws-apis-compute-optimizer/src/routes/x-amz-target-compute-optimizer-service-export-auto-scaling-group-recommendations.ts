import { initTRPC, TRPCError } from '@trpc/server'
import {
  ExportAutoScalingGroupRecommendationsRequestSchema,
  ExportAutoScalingGroupRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsRouter =
  t.router({
    postXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendations: t.procedure
      .input(ExportAutoScalingGroupRecommendationsRequestSchema)
      .output(ExportAutoScalingGroupRecommendationsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
