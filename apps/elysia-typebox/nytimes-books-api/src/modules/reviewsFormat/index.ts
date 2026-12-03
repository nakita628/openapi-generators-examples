import { Elysia } from 'elysia'
import { ReviewsFormatModel } from './model'

export const reviewsFormat = new Elysia().get('/reviews.:format', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: ReviewsFormatModel.GETReviewsFormatParams,
  query: ReviewsFormatModel.GETReviewsFormatQuery,
  response: { 200: ReviewsFormatModel.GETReviewsFormatResponse200 },
  detail: {
    tags: [],
    summary: 'Reviews',
    operationId: 'GET_reviews-format',
    security: [{ 'api-key': [] }],
  },
})
