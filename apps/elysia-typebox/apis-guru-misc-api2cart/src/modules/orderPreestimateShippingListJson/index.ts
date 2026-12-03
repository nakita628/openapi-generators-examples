import { Elysia } from 'elysia'
import {
  ModelResponseOrderPreestimateShippingListSchema,
  OrderPreestimateShippingListSchema,
  OrderPreestimateShippingSchema,
  PaginationSchema,
  ResponseOrderPreestimateShippingListResultSchema,
} from '../../components/schemas'
import { OrderPreestimateShippingListJsonModel } from './model'

export const orderPreestimateShippingListJson = new Elysia()
  .model({
    ModelResponseOrderPreestimateShippingList: ModelResponseOrderPreestimateShippingListSchema,
    OrderPreestimateShippingList: OrderPreestimateShippingListSchema,
    OrderPreestimateShipping: OrderPreestimateShippingSchema,
    Pagination: PaginationSchema,
    ResponseOrderPreestimateShippingListResult: ResponseOrderPreestimateShippingListResultSchema,
  })
  .post('/order.preestimate_shipping.list.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OrderPreestimateShippingList',
    response: { 200: 'ModelResponseOrderPreestimateShippingList' },
    detail: {
      tags: ['order'],
      description: 'Retrieve list of order preestimated shipping methods',
      operationId: 'OrderPreestimateShippingList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
