import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteCacheClusterRouter = t.router({
  getActionDeleteCacheCluster: t.procedure
    .input(
      type({
        CacheClusterId: 'string',
        'FinalSnapshotIdentifier?': 'string',
        Action: "'DeleteCacheCluster'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCacheCluster: t.procedure
    .input(type({ Action: "'DeleteCacheCluster'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
