import { Elysia, t } from 'elysia'
import { ActionDescribereservednodeexchangestatusModel } from './model'

export const actionDescribereservednodeexchangestatus = new Elysia()
  .get('/#Action=DescribeReservedNodeExchangeStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribereservednodeexchangestatusModel.GET_DescribeReservedNodeExchangeStatusQuery,
    headers:
      ActionDescribereservednodeexchangestatusModel.GET_DescribeReservedNodeExchangeStatusHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns exchange status details and associated metadata for a reserved-node exchange. Statuses include such values as in progress and requested.',
      operationId: 'GET_DescribeReservedNodeExchangeStatus',
    },
  })
  .post('/#Action=DescribeReservedNodeExchangeStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribereservednodeexchangestatusModel.POST_DescribeReservedNodeExchangeStatusQuery,
    headers:
      ActionDescribereservednodeexchangestatusModel.POST_DescribeReservedNodeExchangeStatusHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns exchange status details and associated metadata for a reserved-node exchange. Statuses include such values as in progress and requested.',
      operationId: 'POST_DescribeReservedNodeExchangeStatus',
    },
  })
