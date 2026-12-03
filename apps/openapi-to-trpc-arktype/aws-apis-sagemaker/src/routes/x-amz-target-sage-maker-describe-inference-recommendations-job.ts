import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeInferenceRecommendationsJobRequestSchema,
  DescribeInferenceRecommendationsJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeInferenceRecommendationsJobRouter = t.router({
  postXAmzTargetSageMakerDescribeInferenceRecommendationsJob: t.procedure
    .input(DescribeInferenceRecommendationsJobRequestSchema)
    .output(DescribeInferenceRecommendationsJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
