import { Elysia } from 'elysia'
import { CartCouponConditionAddJsonModel } from './model'

export const cartCouponConditionAddJson = new Elysia().post(
  '/cart.coupon.condition.add.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: CartCouponConditionAddJsonModel.CartCouponConditionAddQuery,
    response: { 200: CartCouponConditionAddJsonModel.CartCouponConditionAddResponse200 },
    detail: {
      tags: ['cart'],
      description: 'Create new coupon condition',
      operationId: 'CartCouponConditionAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
