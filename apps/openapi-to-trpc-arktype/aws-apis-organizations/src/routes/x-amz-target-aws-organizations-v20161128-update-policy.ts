import { initTRPC, TRPCError } from '@trpc/server'
import { UpdatePolicyRequestSchema, UpdatePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128UpdatePolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128UpdatePolicy: t.procedure
    .input(UpdatePolicyRequestSchema)
    .output(UpdatePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
