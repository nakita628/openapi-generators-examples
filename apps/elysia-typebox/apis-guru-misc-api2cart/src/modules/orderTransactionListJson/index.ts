import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  ModelResponseOrderTransactionListSchema,
  OrderTransactionSchema,
  PaginationSchema,
  ResponseOrderTransactionListResultSchema,
} from '../../components/schemas'
import { OrderTransactionListJsonModel } from './model'

export const orderTransactionListJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    ModelResponseOrderTransactionList: ModelResponseOrderTransactionListSchema,
    OrderTransaction: OrderTransactionSchema,
    Pagination: PaginationSchema,
    ResponseOrderTransactionListResult: ResponseOrderTransactionListResultSchema,
  })
  .get('/order.transaction.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrderTransactionListJsonModel.OrderTransactionListQuery,
    response: { 200: 'ModelResponseOrderTransactionList' },
    detail: {
      tags: ['order'],
      description: 'Retrieve list of order transaction',
      operationId: 'OrderTransactionList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
