import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeClusterInputSchema, DescribeClusterOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceDescribeClusterRouter = t.router({
  postXAmzTargetElasticMapReduceDescribeCluster: t.procedure
    .input(DescribeClusterInputSchema)
    .output(DescribeClusterOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
