import { Elysia } from 'elysia'
import { CartCouponAddSchema } from '../../components/schemas'
import { CartCouponAddJsonModel } from './model'

export const cartCouponAddJson = new Elysia()
  .model({ CartCouponAdd: CartCouponAddSchema })
  .post('/cart.coupon.add.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CartCouponAdd',
    response: { 200: CartCouponAddJsonModel.CartCouponAddResponse200 },
    detail: {
      tags: ['cart'],
      description: 'Create new coupon',
      operationId: 'CartCouponAdd',
      security: [{ api_key: [], store_key: [] }],
    },
  })
