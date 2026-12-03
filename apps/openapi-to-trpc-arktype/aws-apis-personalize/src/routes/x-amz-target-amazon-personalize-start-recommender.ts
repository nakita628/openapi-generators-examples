import { initTRPC, TRPCError } from '@trpc/server'
import { StartRecommenderRequestSchema, StartRecommenderResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeStartRecommenderRouter = t.router({
  postXAmzTargetAmazonPersonalizeStartRecommender: t.procedure
    .input(StartRecommenderRequestSchema)
    .output(StartRecommenderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
