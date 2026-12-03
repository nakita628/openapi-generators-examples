import { Elysia } from 'elysia'
import { CartGiftcardAddJsonModel } from './model'

export const cartGiftcardAddJson = new Elysia().post('/cart.giftcard.add.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: CartGiftcardAddJsonModel.CartGiftcardAddQuery,
  response: { 200: CartGiftcardAddJsonModel.CartGiftcardAddResponse200 },
  detail: {
    tags: ['cart'],
    description: 'Create new gift card',
    operationId: 'CartGiftcardAdd',
    security: [{ api_key: [], store_key: [] }],
  },
})
