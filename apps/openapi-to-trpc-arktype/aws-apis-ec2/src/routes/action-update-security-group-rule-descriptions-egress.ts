import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IpPermissionSchema, SecurityGroupRuleDescriptionSchema } from '../components'

const t = initTRPC.create()

export const ActionUpdateSecurityGroupRuleDescriptionsEgressRouter = t.router({
  getActionUpdateSecurityGroupRuleDescriptionsEgress: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'GroupId?': 'string',
        'GroupName?': 'string',
        'IpPermissions?': type(type(IpPermissionSchema).and('unknown')).array(),
        'SecurityGroupRuleDescription?': type(
          type(SecurityGroupRuleDescriptionSchema).and('unknown'),
        ).array(),
        Action: "'UpdateSecurityGroupRuleDescriptionsEgress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateSecurityGroupRuleDescriptionsEgress: t.procedure
    .input(type({ Action: "'UpdateSecurityGroupRuleDescriptionsEgress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
