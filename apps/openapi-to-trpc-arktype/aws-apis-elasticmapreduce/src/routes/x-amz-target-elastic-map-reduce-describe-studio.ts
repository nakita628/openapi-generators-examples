import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeStudioInputSchema, DescribeStudioOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDescribeStudioRouter = t.router({
  postXAmzTargetElasticMapReduceDescribeStudio: t.procedure
    .input(DescribeStudioInputSchema)
    .output(DescribeStudioOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
