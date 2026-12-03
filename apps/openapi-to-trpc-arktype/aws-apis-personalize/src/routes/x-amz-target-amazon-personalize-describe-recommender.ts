import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeRecommenderRequestSchema, DescribeRecommenderResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeRecommenderRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeRecommender: t.procedure
    .input(DescribeRecommenderRequestSchema)
    .output(DescribeRecommenderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
