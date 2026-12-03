import { Elysia } from 'elysia'
import { BasketLiveShippingServiceDeleteJsonModel } from './model'

export const basketLiveShippingServiceDeleteJson = new Elysia().delete(
  '/basket.live_shipping_service.delete.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: BasketLiveShippingServiceDeleteJsonModel.BasketLiveShippingServiceDeleteQuery,
    response: {
      200: BasketLiveShippingServiceDeleteJsonModel.BasketLiveShippingServiceDeleteResponse200,
    },
    detail: {
      tags: ['basket'],
      description: 'Delete live shipping rate service. (Beta)',
      operationId: 'BasketLiveShippingServiceDelete',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
