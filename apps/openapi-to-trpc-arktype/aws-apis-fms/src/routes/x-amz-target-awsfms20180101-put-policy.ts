import { initTRPC, TRPCError } from '@trpc/server'
import { PutPolicyRequestSchema, PutPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101PutPolicyRouter = t.router({
  postXAmzTargetAWSFMS20180101PutPolicy: t.procedure
    .input(PutPolicyRequestSchema)
    .output(PutPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
