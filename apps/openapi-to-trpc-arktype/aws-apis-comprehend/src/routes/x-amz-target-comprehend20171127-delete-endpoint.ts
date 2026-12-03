import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEndpointRequestSchema, DeleteEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DeleteEndpointRouter = t.router({
  postXAmzTargetComprehend20171127DeleteEndpoint: t.procedure
    .input(DeleteEndpointRequestSchema)
    .output(DeleteEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
