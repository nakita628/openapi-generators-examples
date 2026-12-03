import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteFirewallManagerRuleGroupsRequestSchema,
  DeleteFirewallManagerRuleGroupsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsRouter = t.router({
  postXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroups: t.procedure
    .input(DeleteFirewallManagerRuleGroupsRequestSchema)
    .output(DeleteFirewallManagerRuleGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
