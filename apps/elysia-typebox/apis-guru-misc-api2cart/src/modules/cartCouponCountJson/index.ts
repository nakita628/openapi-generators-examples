import { Elysia } from 'elysia'
import { CartCouponCountJsonModel } from './model'

export const cartCouponCountJson = new Elysia().get('/cart.coupon.count.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CartCouponCountJsonModel.CartCouponCountQuery,
  response: { 200: CartCouponCountJsonModel.CartCouponCountResponse200 },
  detail: {
    tags: ['cart'],
    description: 'Get cart coupons count.',
    operationId: 'CartCouponCount',
    security: [{ api_key: [], store_key: [] }],
  },
})
