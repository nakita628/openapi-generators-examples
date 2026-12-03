import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeReservedCacheNodesOfferingsRouter = t.router({
  getActionDescribeReservedCacheNodesOfferings: t.procedure
    .input(
      type({
        'ReservedCacheNodesOfferingId?': 'string',
        'CacheNodeType?': 'string',
        'Duration?': 'string',
        'ProductDescription?': 'string',
        'OfferingType?': 'string',
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        Action: "'DescribeReservedCacheNodesOfferings'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReservedCacheNodesOfferings: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeReservedCacheNodesOfferings'",
        Version: "'2015-02-02'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
