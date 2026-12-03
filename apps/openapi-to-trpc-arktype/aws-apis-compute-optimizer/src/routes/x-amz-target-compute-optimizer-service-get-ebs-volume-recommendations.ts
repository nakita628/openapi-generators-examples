import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetEBSVolumeRecommendationsRequestSchema,
  GetEBSVolumeRecommendationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsRouter = t.router({
  postXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendations: t.procedure
    .input(GetEBSVolumeRecommendationsRequestSchema)
    .output(GetEBSVolumeRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
