import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDataProtectionPolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteDataProtectionPolicyRouter = t.router({
  postXAmzTargetLogs20140328DeleteDataProtectionPolicy: t.procedure
    .input(DeleteDataProtectionPolicyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
