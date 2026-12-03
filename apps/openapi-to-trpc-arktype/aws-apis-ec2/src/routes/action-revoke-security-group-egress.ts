import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IpPermissionSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRevokeSecurityGroupEgressRouter = t.router({
  getActionRevokeSecurityGroupEgress: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        GroupId: 'string',
        'IpPermissions?': type(type(IpPermissionSchema).and('unknown')).array(),
        'SecurityGroupRuleId?': type(type(StringSchema).and('unknown')).array(),
        'CidrIp?': 'string',
        'FromPort?': 'number.integer',
        'IpProtocol?': 'string',
        'ToPort?': 'number.integer',
        'SourceSecurityGroupName?': 'string',
        'SourceSecurityGroupOwnerId?': 'string',
        Action: "'RevokeSecurityGroupEgress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeSecurityGroupEgress: t.procedure
    .input(type({ Action: "'RevokeSecurityGroupEgress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
