import { Elysia } from 'elysia'
import {
  CouponHistorySchema,
  GiftCardSchema,
  ModelResponseCartGiftCardListSchema,
  PaginationSchema,
  ResponseCartGiftcardListResultSchema,
} from '../../components/schemas'
import { CartGiftcardListJsonModel } from './model'

export const cartGiftcardListJson = new Elysia()
  .model({
    CouponHistory: CouponHistorySchema,
    GiftCard: GiftCardSchema,
    ModelResponseCartGiftCardList: ModelResponseCartGiftCardListSchema,
    Pagination: PaginationSchema,
    ResponseCartGiftcardListResult: ResponseCartGiftcardListResultSchema,
  })
  .get('/cart.giftcard.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: CartGiftcardListJsonModel.CartGiftcardListQuery,
    response: { 200: 'ModelResponseCartGiftCardList' },
    detail: {
      tags: ['cart'],
      description: 'Get gift cards list.',
      operationId: 'CartGiftcardList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
