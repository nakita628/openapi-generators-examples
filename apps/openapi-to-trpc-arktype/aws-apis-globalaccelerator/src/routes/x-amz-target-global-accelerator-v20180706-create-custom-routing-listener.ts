import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCustomRoutingListenerRequestSchema,
  CreateCustomRoutingListenerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListener: t.procedure
    .input(CreateCustomRoutingListenerRequestSchema)
    .output(CreateCustomRoutingListenerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
