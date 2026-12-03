import { initTRPC, TRPCError } from '@trpc/server'
import {
  DiscoverPollEndpointRequestSchema,
  DiscoverPollEndpointResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DiscoverPollEndpointRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DiscoverPollEndpoint: t.procedure
    .input(DiscoverPollEndpointRequestSchema)
    .output(DiscoverPollEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
