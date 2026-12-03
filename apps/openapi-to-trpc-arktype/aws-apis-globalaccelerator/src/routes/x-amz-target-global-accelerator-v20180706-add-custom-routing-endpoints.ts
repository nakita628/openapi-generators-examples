import { initTRPC, TRPCError } from '@trpc/server'
import {
  AddCustomRoutingEndpointsRequestSchema,
  AddCustomRoutingEndpointsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpoints: t.procedure
    .input(AddCustomRoutingEndpointsRequestSchema)
    .output(AddCustomRoutingEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
