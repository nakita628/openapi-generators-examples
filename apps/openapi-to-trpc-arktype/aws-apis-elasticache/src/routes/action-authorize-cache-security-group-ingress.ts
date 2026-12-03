import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAuthorizeCacheSecurityGroupIngressRouter = t.router({
  getActionAuthorizeCacheSecurityGroupIngress: t.procedure
    .input(
      type({
        CacheSecurityGroupName: 'string',
        EC2SecurityGroupName: 'string',
        EC2SecurityGroupOwnerId: 'string',
        Action: "'AuthorizeCacheSecurityGroupIngress'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAuthorizeCacheSecurityGroupIngress: t.procedure
    .input(type({ Action: "'AuthorizeCacheSecurityGroupIngress'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
