import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeReservedCacheNodesRouter = t.router({
  getActionDescribeReservedCacheNodes: t.procedure
    .input(
      type({
        'ReservedCacheNodeId?': 'string',
        'ReservedCacheNodesOfferingId?': 'string',
        'CacheNodeType?': 'string',
        'Duration?': 'string',
        'ProductDescription?': 'string',
        'OfferingType?': 'string',
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        Action: "'DescribeReservedCacheNodes'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedCacheNodes: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeReservedCacheNodes'",
        Version: "'2015-02-02'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
