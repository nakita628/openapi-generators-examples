import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeEndpointRequestSchema, DescribeEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeEndpointRouter = t.router({
  postXAmzTargetAWSEventsDescribeEndpoint: t.procedure
    .input(DescribeEndpointRequestSchema)
    .output(DescribeEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
