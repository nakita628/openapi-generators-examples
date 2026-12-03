import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRetentionPolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328DeleteRetentionPolicyRouter = t.router({
  postXAmzTargetLogs20140328DeleteRetentionPolicy: t.procedure
    .input(DeleteRetentionPolicyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
