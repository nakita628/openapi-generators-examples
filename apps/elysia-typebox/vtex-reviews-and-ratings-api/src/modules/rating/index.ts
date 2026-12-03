import { Elysia } from 'elysia'
import { RatingModel } from './model'

export const rating = new Elysia().get('/rating/:productId', ({ params, headers }) => { throw new Error('Not implemented') }, {
  params: RatingModel.GetProductRatingParams,
  headers: RatingModel.GetProductRatingHeaders,
  response: { 200: RatingModel.GetProductRatingResponse200 },
  detail: {
    tags: ['Rating'],
    summary: 'Get Product Rating',
    description: 'Retrieves the rating of a specific product.',
    operationId: 'GetProductRating',
  },
})
