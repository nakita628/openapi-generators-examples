import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeTagsRequestSchema, DescribeTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DescribeTagsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DescribeTags: t.procedure
    .input(DescribeTagsRequestSchema)
    .output(DescribeTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
