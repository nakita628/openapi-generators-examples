import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeTagsInputSchema, DescribeTagsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212DescribeTagsRouter = t.router({
  postXAmzTargetAmazonML20141212DescribeTags: t.procedure
    .input(DescribeTagsInputSchema)
    .output(DescribeTagsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
