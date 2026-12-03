import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeCacheEngineVersionsRouter = t.router({
  getActionDescribeCacheEngineVersions: t.procedure
    .input(
      type({
        'Engine?': 'string',
        'EngineVersion?': 'string',
        'CacheParameterGroupFamily?': 'string',
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        'DefaultOnly?': 'boolean',
        Action: "'DescribeCacheEngineVersions'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCacheEngineVersions: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeCacheEngineVersions'",
        Version: "'2015-02-02'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
