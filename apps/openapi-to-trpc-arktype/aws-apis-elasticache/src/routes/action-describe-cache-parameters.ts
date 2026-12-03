import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeCacheParametersRouter = t.router({
  getActionDescribeCacheParameters: t.procedure
    .input(
      type({
        CacheParameterGroupName: 'string',
        'Source?': 'string',
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        Action: "'DescribeCacheParameters'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeCacheParameters: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeCacheParameters'",
        Version: "'2015-02-02'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
