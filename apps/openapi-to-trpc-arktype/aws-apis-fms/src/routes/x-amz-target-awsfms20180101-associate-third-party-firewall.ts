import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateThirdPartyFirewallRequestSchema,
  AssociateThirdPartyFirewallResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101AssociateThirdPartyFirewallRouter = t.router({
  postXAmzTargetAWSFMS20180101AssociateThirdPartyFirewall: t.procedure
    .input(AssociateThirdPartyFirewallRequestSchema)
    .output(AssociateThirdPartyFirewallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
