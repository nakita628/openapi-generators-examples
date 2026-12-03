import { Elysia, t } from 'elysia'
import { ActionDescribereservedcachenodesModel } from './model'

export const actionDescribereservedcachenodes = new Elysia()
  .get('/#Action=DescribeReservedCacheNodes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereservedcachenodesModel.GET_DescribeReservedCacheNodesQuery,
    headers: ActionDescribereservedcachenodesModel.GET_DescribeReservedCacheNodesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about reserved cache nodes for this account, or about a specified reserved cache node.',
      operationId: 'GET_DescribeReservedCacheNodes',
    },
  })
  .post('/#Action=DescribeReservedCacheNodes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereservedcachenodesModel.POST_DescribeReservedCacheNodesQuery,
    headers: ActionDescribereservedcachenodesModel.POST_DescribeReservedCacheNodesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about reserved cache nodes for this account, or about a specified reserved cache node.',
      operationId: 'POST_DescribeReservedCacheNodes',
    },
  })
