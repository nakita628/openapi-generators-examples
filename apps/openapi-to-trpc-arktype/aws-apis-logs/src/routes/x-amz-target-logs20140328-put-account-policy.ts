import { initTRPC, TRPCError } from '@trpc/server'
import { PutAccountPolicyRequestSchema, PutAccountPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328PutAccountPolicyRouter = t.router({
  postXAmzTargetLogs20140328PutAccountPolicy: t.procedure
    .input(PutAccountPolicyRequestSchema)
    .output(PutAccountPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
