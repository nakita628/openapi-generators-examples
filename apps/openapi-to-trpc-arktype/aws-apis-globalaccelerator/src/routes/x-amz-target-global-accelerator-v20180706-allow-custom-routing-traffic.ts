import { initTRPC, TRPCError } from '@trpc/server'
import { AllowCustomRoutingTrafficRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTraffic: t.procedure
    .input(AllowCustomRoutingTrafficRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
