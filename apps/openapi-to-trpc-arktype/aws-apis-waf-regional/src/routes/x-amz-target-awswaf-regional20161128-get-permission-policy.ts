import { initTRPC, TRPCError } from '@trpc/server'
import { GetPermissionPolicyRequestSchema, GetPermissionPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetPermissionPolicyRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetPermissionPolicy: t.procedure
    .input(GetPermissionPolicyRequestSchema)
    .output(GetPermissionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
