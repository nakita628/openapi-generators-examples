import { Elysia, t } from 'elysia'
import { ActionDescribereservedcachenodesofferingsModel } from './model'

export const actionDescribereservedcachenodesofferings = new Elysia()
  .get('/#Action=DescribeReservedCacheNodesOfferings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribereservedcachenodesofferingsModel.GET_DescribeReservedCacheNodesOfferingsQuery,
    headers:
      ActionDescribereservedcachenodesofferingsModel.GET_DescribeReservedCacheNodesOfferingsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Lists available reserved cache node offerings.',
      operationId: 'GET_DescribeReservedCacheNodesOfferings',
    },
  })
  .post('/#Action=DescribeReservedCacheNodesOfferings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribereservedcachenodesofferingsModel.POST_DescribeReservedCacheNodesOfferingsQuery,
    headers:
      ActionDescribereservedcachenodesofferingsModel.POST_DescribeReservedCacheNodesOfferingsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Lists available reserved cache node offerings.',
      operationId: 'POST_DescribeReservedCacheNodesOfferings',
    },
  })
