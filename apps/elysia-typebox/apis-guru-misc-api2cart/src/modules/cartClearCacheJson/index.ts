import { Elysia } from 'elysia'
import { CartClearCacheJsonModel } from './model'

export const cartClearCacheJson = new Elysia().post('/cart.clear_cache.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CartClearCacheJsonModel.CartClearCacheQuery,
  response: { 200: CartClearCacheJsonModel.CartClearCacheResponse200 },
  detail: {
    tags: ['cart'],
    description: 'Clear cache on store.',
    operationId: 'CartClearCache',
    security: [{ api_key: [], store_key: [] }],
  },
})
