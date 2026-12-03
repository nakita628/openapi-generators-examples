import { initTRPC, TRPCError } from '@trpc/server'
import { PutResourcePolicyRequestSchema, PutResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutResourcePolicyRouter = t.router({
  postXAmzTargetLogs20140328PutResourcePolicy: t.procedure
    .input(PutResourcePolicyRequestSchema)
    .output(PutResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
