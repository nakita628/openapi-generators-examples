import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEndpointInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteEndpointRouter = t.router({
  postXAmzTargetSageMakerDeleteEndpoint: t.procedure
    .input(DeleteEndpointInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
