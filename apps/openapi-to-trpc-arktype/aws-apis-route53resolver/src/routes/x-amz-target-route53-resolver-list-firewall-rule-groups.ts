import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListFirewallRuleGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListFirewallRuleGroupsRouter = t.router({
  postXAmzTargetRoute53ResolverListFirewallRuleGroups: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListFirewallRuleGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
