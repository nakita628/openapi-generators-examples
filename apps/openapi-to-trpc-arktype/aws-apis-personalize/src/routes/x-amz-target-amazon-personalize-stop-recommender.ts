import { initTRPC, TRPCError } from '@trpc/server'
import { StopRecommenderRequestSchema, StopRecommenderResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeStopRecommenderRouter = t.router({
  postXAmzTargetAmazonPersonalizeStopRecommender: t.procedure
    .input(StopRecommenderRequestSchema)
    .output(StopRecommenderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
