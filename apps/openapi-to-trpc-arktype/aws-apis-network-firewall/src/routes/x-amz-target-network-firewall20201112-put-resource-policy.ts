import { initTRPC, TRPCError } from '@trpc/server'
import { PutResourcePolicyRequestSchema, PutResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112PutResourcePolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112PutResourcePolicy: t.procedure
    .input(PutResourcePolicyRequestSchema)
    .output(PutResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
