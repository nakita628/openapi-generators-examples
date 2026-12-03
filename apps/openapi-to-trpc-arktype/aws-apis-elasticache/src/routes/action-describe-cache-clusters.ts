import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeCacheClustersRouter = t.router({
  getActionDescribeCacheClusters: t.procedure
    .input(
      type({
        'CacheClusterId?': 'string',
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        'ShowCacheNodeInfo?': 'boolean',
        'ShowCacheClustersNotInReplicationGroups?': 'boolean',
        Action: "'DescribeCacheClusters'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCacheClusters: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeCacheClusters'",
        Version: "'2015-02-02'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
