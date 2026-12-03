import { initTRPC, TRPCError } from '@trpc/server'
import {
  ExportEC2InstanceRecommendationsRequestSchema,
  ExportEC2InstanceRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendations: t.procedure
    .input(ExportEC2InstanceRecommendationsRequestSchema)
    .output(ExportEC2InstanceRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
