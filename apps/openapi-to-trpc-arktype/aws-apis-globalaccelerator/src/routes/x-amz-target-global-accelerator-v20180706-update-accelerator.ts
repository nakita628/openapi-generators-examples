import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateAcceleratorRequestSchema, UpdateAcceleratorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706UpdateAccelerator: t.procedure
    .input(UpdateAcceleratorRequestSchema)
    .output(UpdateAcceleratorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
