import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeEndpointRequestSchema, DescribeEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DescribeEndpointRouter = t.router({
  postXAmzTargetComprehend20171127DescribeEndpoint: t.procedure
    .input(DescribeEndpointRequestSchema)
    .output(DescribeEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
