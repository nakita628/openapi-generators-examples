import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDevEndpointRequestSchema, DeleteDevEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteDevEndpointRouter = t.router({
  postXAmzTargetAWSGlueDeleteDevEndpoint: t.procedure
    .input(DeleteDevEndpointRequestSchema)
    .output(DeleteDevEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
