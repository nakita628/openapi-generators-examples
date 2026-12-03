import { Elysia } from 'elysia'
import { OrderFulfillmentStatusListJsonModel } from './model'

export const orderFulfillmentStatusListJson = new Elysia().get(
  '/order.fulfillment_status.list.json',
  () => { throw new Error('Not implemented') },
  {
    response: { 200: OrderFulfillmentStatusListJsonModel.OrderFulfillmentStatusListResponse200 },
    detail: {
      tags: ['order'],
      description: 'Retrieve list of fulfillment statuses',
      operationId: 'OrderFulfillmentStatusList',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
