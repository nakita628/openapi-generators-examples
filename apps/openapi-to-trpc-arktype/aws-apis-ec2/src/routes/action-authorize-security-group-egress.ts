import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IpPermissionSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionAuthorizeSecurityGroupEgressRouter = t.router({
  getActionAuthorizeSecurityGroupEgress: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        GroupId: 'string',
        'IpPermissions?': type(type(IpPermissionSchema).and('unknown')).array(),
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'CidrIp?': 'string',
        'FromPort?': 'number.integer',
        'IpProtocol?': 'string',
        'ToPort?': 'number.integer',
        'SourceSecurityGroupName?': 'string',
        'SourceSecurityGroupOwnerId?': 'string',
        Action: "'AuthorizeSecurityGroupEgress'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeSecurityGroupEgress: t.procedure
    .input(type({ Action: "'AuthorizeSecurityGroupEgress'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
