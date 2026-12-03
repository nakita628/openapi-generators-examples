import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateRealtimeEndpointInputSchema,
  CreateRealtimeEndpointOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212CreateRealtimeEndpointRouter = t.router({
  postXAmzTargetAmazonML20141212CreateRealtimeEndpoint: t.procedure
    .input(CreateRealtimeEndpointInputSchema)
    .output(CreateRealtimeEndpointOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
