import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeCacheSubnetGroupsRouter = t.router({
  getActionDescribeCacheSubnetGroups: t.procedure
    .input(
      type({
        'CacheSubnetGroupName?': 'string',
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        Action: "'DescribeCacheSubnetGroups'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCacheSubnetGroups: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeCacheSubnetGroups'",
        Version: "'2015-02-02'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
