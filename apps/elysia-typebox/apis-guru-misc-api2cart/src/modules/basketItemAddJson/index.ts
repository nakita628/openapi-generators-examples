import { Elysia } from 'elysia'
import { BasketItemAddJsonModel } from './model'

export const basketItemAddJson = new Elysia().post('/basket.item.add.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: BasketItemAddJsonModel.BasketItemAddQuery,
  response: { 200: BasketItemAddJsonModel.BasketItemAddResponse200 },
  detail: {
    tags: ['basket'],
    description: 'Add item to basket',
    operationId: 'BasketItemAdd',
    security: [{ api_key: [], store_key: [] }],
  },
})
