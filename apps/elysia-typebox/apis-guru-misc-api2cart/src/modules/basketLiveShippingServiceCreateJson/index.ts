import { Elysia } from 'elysia'
import { BasketLiveShippingServiceCreateJsonModel } from './model'

export const basketLiveShippingServiceCreateJson = new Elysia().post(
  '/basket.live_shipping_service.create.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: BasketLiveShippingServiceCreateJsonModel.BasketLiveShippingServiceCreateQuery,
    response: {
      200: BasketLiveShippingServiceCreateJsonModel.BasketLiveShippingServiceCreateResponse200,
    },
    detail: {
      tags: ['basket'],
      description: 'Create live shipping rate service. (Beta)',
      operationId: 'BasketLiveShippingServiceCreate',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
