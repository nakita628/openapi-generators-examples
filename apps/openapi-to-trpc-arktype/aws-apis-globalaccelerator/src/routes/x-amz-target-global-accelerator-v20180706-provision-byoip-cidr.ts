import { initTRPC, TRPCError } from '@trpc/server'
import { ProvisionByoipCidrRequestSchema, ProvisionByoipCidrResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidr: t.procedure
    .input(ProvisionByoipCidrRequestSchema)
    .output(ProvisionByoipCidrResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
