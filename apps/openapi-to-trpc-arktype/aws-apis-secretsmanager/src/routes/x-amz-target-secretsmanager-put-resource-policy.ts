import { initTRPC, TRPCError } from '@trpc/server'
import { PutResourcePolicyRequestSchema, PutResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerPutResourcePolicyRouter = t.router({
  postXAmzTargetSecretsmanagerPutResourcePolicy: t.procedure
    .input(PutResourcePolicyRequestSchema)
    .output(PutResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
