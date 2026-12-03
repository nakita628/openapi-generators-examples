import { initTRPC, TRPCError } from '@trpc/server'
import { SendBonusRequestSchema, SendBonusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117SendBonusRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117SendBonus: t.procedure
    .input(SendBonusRequestSchema)
    .output(SendBonusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
