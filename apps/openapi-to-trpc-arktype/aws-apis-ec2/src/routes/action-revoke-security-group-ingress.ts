import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IpPermissionSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRevokeSecurityGroupIngressRouter = t.router({
  getActionRevokeSecurityGroupIngress: t.procedure
    .input(
      type({
        'CidrIp?': 'string',
        'FromPort?': 'number.integer',
        'GroupId?': 'string',
        'GroupName?': 'string',
        'IpPermissions?': type(type(IpPermissionSchema).and('unknown')).array(),
        'IpProtocol?': 'string',
        'SourceSecurityGroupName?': 'string',
        'SourceSecurityGroupOwnerId?': 'string',
        'ToPort?': 'number.integer',
        'DryRun?': 'boolean',
        'SecurityGroupRuleId?': type(type(StringSchema).and('unknown')).array(),
        Action: "'RevokeSecurityGroupIngress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeSecurityGroupIngress: t.procedure
    .input(type({ Action: "'RevokeSecurityGroupIngress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
