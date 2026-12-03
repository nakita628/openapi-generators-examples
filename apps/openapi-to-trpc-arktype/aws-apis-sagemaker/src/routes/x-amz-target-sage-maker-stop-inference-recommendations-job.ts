import { initTRPC, TRPCError } from '@trpc/server'
import { StopInferenceRecommendationsJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopInferenceRecommendationsJobRouter = t.router({
  postXAmzTargetSageMakerStopInferenceRecommendationsJob: t.procedure
    .input(StopInferenceRecommendationsJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
