import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeClustersRequestSchema, DescribeClustersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DescribeClustersRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DescribeClusters: t.procedure
    .input(DescribeClustersRequestSchema)
    .output(DescribeClustersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
