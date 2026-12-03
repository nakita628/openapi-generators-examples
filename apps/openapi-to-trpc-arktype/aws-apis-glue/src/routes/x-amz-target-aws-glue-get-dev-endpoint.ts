import { initTRPC, TRPCError } from '@trpc/server'
import { GetDevEndpointRequestSchema, GetDevEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDevEndpointRouter = t.router({
  postXAmzTargetAWSGlueGetDevEndpoint: t.procedure
    .input(GetDevEndpointRequestSchema)
    .output(GetDevEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
