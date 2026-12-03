import { Elysia } from 'elysia'
import { CartGiftcardCountJsonModel } from './model'

export const cartGiftcardCountJson = new Elysia().get(
  '/cart.giftcard.count.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: CartGiftcardCountJsonModel.CartGiftcardCountQuery,
    response: { 200: CartGiftcardCountJsonModel.CartGiftcardCountResponse200 },
    detail: {
      tags: ['cart'],
      description: 'Get gift cards count.',
      operationId: 'CartGiftcardCount',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
