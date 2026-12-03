import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEndpointConfigInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteEndpointConfigRouter = t.router({
  postXAmzTargetSageMakerDeleteEndpointConfig: t.procedure
    .input(DeleteEndpointConfigInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
