import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeRegistryRequestSchema, DescribeRegistryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistryRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeRegistry: t.procedure
    .input(DescribeRegistryRequestSchema)
    .output(DescribeRegistryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
