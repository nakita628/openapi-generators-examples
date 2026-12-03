import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IpPermissionSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAuthorizeSecurityGroupIngressRouter = t.router({
  getActionAuthorizeSecurityGroupIngress: t.procedure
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
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'AuthorizeSecurityGroupIngress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeSecurityGroupIngress: t.procedure
    .input(type({ Action: "'AuthorizeSecurityGroupIngress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
