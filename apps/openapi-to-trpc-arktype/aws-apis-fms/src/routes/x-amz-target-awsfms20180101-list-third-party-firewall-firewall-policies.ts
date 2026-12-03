import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListThirdPartyFirewallFirewallPoliciesResponseSchema,
  ThirdPartyFirewallSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesRouter = t.router({
  postXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPolicies: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ThirdPartyFirewall: type(ThirdPartyFirewallSchema).and(
          type('unknown').describe('The name of the third-party firewall vendor.'),
        ),
      }),
    )
    .output(ListThirdPartyFirewallFirewallPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
