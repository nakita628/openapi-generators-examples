import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetOrganizationCustomRulePolicyRequestSchema,
  GetOrganizationCustomRulePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicy: t.procedure
    .input(GetOrganizationCustomRulePolicyRequestSchema)
    .output(GetOrganizationCustomRulePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
