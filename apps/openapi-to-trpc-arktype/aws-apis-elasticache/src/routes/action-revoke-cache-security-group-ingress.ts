import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRevokeCacheSecurityGroupIngressRouter = t.router({
  getActionRevokeCacheSecurityGroupIngress: t.procedure
    .input(
      type({
        CacheSecurityGroupName: 'string',
        EC2SecurityGroupName: 'string',
        EC2SecurityGroupOwnerId: 'string',
        Action: "'RevokeCacheSecurityGroupIngress'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRevokeCacheSecurityGroupIngress: t.procedure
    .input(type({ Action: "'RevokeCacheSecurityGroupIngress'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
