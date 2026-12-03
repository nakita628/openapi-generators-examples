import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteCustomRoutingListenerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListener: t.procedure
    .input(DeleteCustomRoutingListenerRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
