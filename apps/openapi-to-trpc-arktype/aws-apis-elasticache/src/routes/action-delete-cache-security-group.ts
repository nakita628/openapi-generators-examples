import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteCacheSecurityGroupRouter = t.router({
  getActionDeleteCacheSecurityGroup: t.procedure
    .input(
      type({
        CacheSecurityGroupName: 'string',
        Action: "'DeleteCacheSecurityGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCacheSecurityGroup: t.procedure
    .input(type({ Action: "'DeleteCacheSecurityGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
