import { Elysia } from 'elysia'
import { CartCouponDeleteJsonModel } from './model'

export const cartCouponDeleteJson = new Elysia().delete(
  '/cart.coupon.delete.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: CartCouponDeleteJsonModel.CartCouponDeleteQuery,
    response: { 200: CartCouponDeleteJsonModel.CartCouponDeleteResponse200 },
    detail: {
      tags: ['cart'],
      description: 'Delete coupon',
      operationId: 'CartCouponDelete',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
