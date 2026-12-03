import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteListenerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DeleteListenerRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DeleteListener: t.procedure
    .input(DeleteListenerRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
