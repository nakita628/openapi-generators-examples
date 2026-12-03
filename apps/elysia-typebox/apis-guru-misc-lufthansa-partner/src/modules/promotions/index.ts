import { Elysia } from 'elysia'
import { PromotionsModel } from './model'

export const promotions = new Elysia().get(
  '/promotions/priceoffers/flights/ond/:origin/:destination',
  ({ params, query }) => { throw new Error('Not implemented') },
  {
    params: PromotionsModel.PriceOffersParams,
    query: PromotionsModel.PriceOffersQuery,
    response: { 200: PromotionsModel.PriceOffersResponse200 },
    detail: {
      tags: ['Promotions'],
      summary: 'Price Offers',
      description: 'Retrieve a best price offer given an origin and destination.',
      operationId: 'Price Offers',
      security: [{ auth: [] }],
    },
  },
)
