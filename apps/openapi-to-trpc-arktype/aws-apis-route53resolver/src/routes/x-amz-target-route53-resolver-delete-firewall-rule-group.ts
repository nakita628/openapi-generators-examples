import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteFirewallRuleGroupRequestSchema,
  DeleteFirewallRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDeleteFirewallRuleGroupRouter = t.router({
  postXAmzTargetRoute53ResolverDeleteFirewallRuleGroup: t.procedure
    .input(DeleteFirewallRuleGroupRequestSchema)
    .output(DeleteFirewallRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
