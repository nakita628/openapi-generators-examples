import { Elysia } from 'elysia'
import { BasketLiveShippingServiceSchema } from '../../components/schemas'
import { BasketLiveShippingServiceListJsonModel } from './model'

export const basketLiveShippingServiceListJson = new Elysia()
  .model({ BasketLiveShippingService: BasketLiveShippingServiceSchema })
  .get('/basket.live_shipping_service.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: BasketLiveShippingServiceListJsonModel.BasketLiveShippingServiceListQuery,
    response: {
      200: BasketLiveShippingServiceListJsonModel.BasketLiveShippingServiceListResponse200,
    },
    detail: {
      tags: ['basket'],
      description: 'Retrieve a list of live shipping rate services. (Beta)',
      operationId: 'BasketLiveShippingServiceList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
