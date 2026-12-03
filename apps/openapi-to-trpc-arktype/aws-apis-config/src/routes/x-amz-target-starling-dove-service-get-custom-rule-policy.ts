import { initTRPC, TRPCError } from '@trpc/server'
import { GetCustomRulePolicyRequestSchema, GetCustomRulePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetCustomRulePolicyRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetCustomRulePolicy: t.procedure
    .input(GetCustomRulePolicyRequestSchema)
    .output(GetCustomRulePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
