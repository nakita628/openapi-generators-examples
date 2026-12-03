import { Elysia } from 'elysia'
import { CartShippingZoneSchema } from '../../components/schemas'
import { CartShippingZonesListJsonModel } from './model'

export const cartShippingZonesListJson = new Elysia()
  .model({ CartShippingZone: CartShippingZoneSchema })
  .get('/cart.shipping_zones.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CartShippingZonesListJsonModel.CartShippingZonesListQuery,
    response: { 200: CartShippingZonesListJsonModel.CartShippingZonesListResponse200 },
    detail: {
      tags: ['cart'],
      description: 'Get list of shipping zones',
      operationId: 'CartShippingZonesList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
