import { Elysia, t } from 'elysia'
import { ActionDescribereservednodesModel } from './model'

export const actionDescribereservednodes = new Elysia()
  .get('/#Action=DescribeReservedNodes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereservednodesModel.GET_DescribeReservedNodesQuery,
    headers: ActionDescribereservednodesModel.GET_DescribeReservedNodesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the descriptions of the reserved nodes.',
      operationId: 'GET_DescribeReservedNodes',
    },
  })
  .post('/#Action=DescribeReservedNodes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereservednodesModel.POST_DescribeReservedNodesQuery,
    headers: ActionDescribereservednodesModel.POST_DescribeReservedNodesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the descriptions of the reserved nodes.',
      operationId: 'POST_DescribeReservedNodes',
    },
  })
