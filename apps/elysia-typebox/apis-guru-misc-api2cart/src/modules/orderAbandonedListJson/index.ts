import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  BaseCustomerSchema,
  CurrencySchema,
  ModelResponseOrderAbandonedListSchema,
  OrderAbandonedSchema,
  OrderItemSchema,
  OrderItemOptionSchema,
  OrderTotalsSchema,
  PaginationSchema,
  ResponseOrderAbandonedListResultSchema,
} from '../../components/schemas'
import { OrderAbandonedListJsonModel } from './model'

export const orderAbandonedListJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    BaseCustomer: BaseCustomerSchema,
    Currency: CurrencySchema,
    ModelResponseOrderAbandonedList: ModelResponseOrderAbandonedListSchema,
    OrderAbandoned: OrderAbandonedSchema,
    OrderItem: OrderItemSchema,
    OrderItemOption: OrderItemOptionSchema,
    OrderTotals: OrderTotalsSchema,
    Pagination: PaginationSchema,
    ResponseOrderAbandonedListResult: ResponseOrderAbandonedListResultSchema,
  })
  .get('/order.abandoned.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrderAbandonedListJsonModel.OrderAbandonedListQuery,
    response: { 200: 'ModelResponseOrderAbandonedList' },
    detail: {
      tags: ['order'],
      description: 'Get list of orders that were left by customers before completing the order.',
      operationId: 'OrderAbandonedList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
