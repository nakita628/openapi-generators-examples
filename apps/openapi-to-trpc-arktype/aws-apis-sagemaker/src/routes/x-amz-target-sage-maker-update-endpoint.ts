import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateEndpointInputSchema, UpdateEndpointOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateEndpointRouter = t.router({
  postXAmzTargetSageMakerUpdateEndpoint: t.procedure
    .input(UpdateEndpointInputSchema)
    .output(UpdateEndpointOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
