import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEndpointConfigInputSchema, CreateEndpointConfigOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateEndpointConfigRouter = t.router({
  postXAmzTargetSageMakerCreateEndpointConfig: t.procedure
    .input(CreateEndpointConfigInputSchema)
    .output(CreateEndpointConfigOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
