import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListFirewallPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112ListFirewallPoliciesRouter = t.router({
  postXAmzTargetNetworkFirewall20201112ListFirewallPolicies: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListFirewallPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
