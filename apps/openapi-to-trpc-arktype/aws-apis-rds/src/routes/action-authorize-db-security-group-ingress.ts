import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAuthorizeDBSecurityGroupIngressRouter = t.router({
  getActionAuthorizeDBSecurityGroupIngress: t.procedure
    .input(
      type({
        DBSecurityGroupName: 'string',
        'CIDRIP?': 'string',
        'EC2SecurityGroupName?': 'string',
        'EC2SecurityGroupId?': 'string',
        'EC2SecurityGroupOwnerId?': 'string',
        Action: "'AuthorizeDBSecurityGroupIngress'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeDBSecurityGroupIngress: t.procedure
    .input(type({ Action: "'AuthorizeDBSecurityGroupIngress'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
