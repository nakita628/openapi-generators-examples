import { initTRPC, TRPCError } from '@trpc/server'
import { PutPermissionPolicyRequestSchema, PutPermissionPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128PutPermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128PutPermissionPolicy: t.procedure
    .input(PutPermissionPolicyRequestSchema)
    .output(PutPermissionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
