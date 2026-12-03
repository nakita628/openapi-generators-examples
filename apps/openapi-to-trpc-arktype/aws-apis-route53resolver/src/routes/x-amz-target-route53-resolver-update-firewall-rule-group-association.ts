import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateFirewallRuleGroupAssociationRequestSchema,
  UpdateFirewallRuleGroupAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociation: t.procedure
    .input(UpdateFirewallRuleGroupAssociationRequestSchema)
    .output(UpdateFirewallRuleGroupAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
