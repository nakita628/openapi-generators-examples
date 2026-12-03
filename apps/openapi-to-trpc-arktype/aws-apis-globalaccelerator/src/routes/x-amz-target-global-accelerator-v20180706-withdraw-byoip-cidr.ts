import { initTRPC, TRPCError } from '@trpc/server'
import { WithdrawByoipCidrRequestSchema, WithdrawByoipCidrResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidr: t.procedure
    .input(WithdrawByoipCidrRequestSchema)
    .output(WithdrawByoipCidrResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
