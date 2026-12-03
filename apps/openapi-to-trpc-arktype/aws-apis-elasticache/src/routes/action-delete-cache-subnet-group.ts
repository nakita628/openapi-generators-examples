import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteCacheSubnetGroupRouter = t.router({
  getActionDeleteCacheSubnetGroup: t.procedure
    .input(
      type({
        CacheSubnetGroupName: 'string',
        Action: "'DeleteCacheSubnetGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCacheSubnetGroup: t.procedure
    .input(type({ Action: "'DeleteCacheSubnetGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
