import { Elysia } from 'elysia'
import {
  A2CDateTimeSchema,
  CouponSchema,
  CouponActionSchema,
  CouponCodeSchema,
  CouponConditionSchema,
  CouponHistorySchema,
  ModelResponseCartCouponListSchema,
  PaginationSchema,
  ResponseCartCouponListResultSchema,
} from '../../components/schemas'
import { CartCouponListJsonModel } from './model'

export const cartCouponListJson = new Elysia()
  .model({
    A2CDateTime: A2CDateTimeSchema,
    Coupon: CouponSchema,
    CouponAction: CouponActionSchema,
    CouponCode: CouponCodeSchema,
    CouponCondition: CouponConditionSchema,
    CouponHistory: CouponHistorySchema,
    ModelResponseCartCouponList: ModelResponseCartCouponListSchema,
    Pagination: PaginationSchema,
    ResponseCartCouponListResult: ResponseCartCouponListResultSchema,
  })
  .get('/cart.coupon.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CartCouponListJsonModel.CartCouponListQuery,
    response: { 200: 'ModelResponseCartCouponList' },
    detail: {
      tags: ['cart'],
      description: 'Get cart coupon discounts.',
      operationId: 'CartCouponList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
