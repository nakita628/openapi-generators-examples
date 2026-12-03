import { initTRPC, TRPCError } from '@trpc/server'
import { AddEndpointsRequestSchema, AddEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706AddEndpointsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706AddEndpoints: t.procedure
    .input(AddEndpointsRequestSchema)
    .output(AddEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
