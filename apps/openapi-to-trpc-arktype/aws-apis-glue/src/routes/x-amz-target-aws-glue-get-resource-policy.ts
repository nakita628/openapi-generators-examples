import { initTRPC, TRPCError } from '@trpc/server'
import { GetResourcePolicyRequestSchema, GetResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetResourcePolicyRouter = t.router({
  postXAmzTargetAWSGlueGetResourcePolicy: t.procedure
    .input(GetResourcePolicyRequestSchema)
    .output(GetResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
