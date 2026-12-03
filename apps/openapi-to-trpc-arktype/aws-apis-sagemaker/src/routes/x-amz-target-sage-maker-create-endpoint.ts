import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEndpointInputSchema, CreateEndpointOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateEndpointRouter = t.router({
  postXAmzTargetSageMakerCreateEndpoint: t.procedure
    .input(CreateEndpointInputSchema)
    .output(CreateEndpointOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
