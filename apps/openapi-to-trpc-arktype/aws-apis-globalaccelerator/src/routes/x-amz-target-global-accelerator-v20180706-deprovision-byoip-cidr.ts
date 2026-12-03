import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeprovisionByoipCidrRequestSchema,
  DeprovisionByoipCidrResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidr: t.procedure
    .input(DeprovisionByoipCidrRequestSchema)
    .output(DeprovisionByoipCidrResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
