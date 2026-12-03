import { Elysia } from 'elysia'
import { SaveMultipleReviewsRequestSchema } from '../../components/schemas'
import { ReviewsModel } from './model'

export const reviews = new Elysia()
  .model({ SaveMultipleReviewsRequest: SaveMultipleReviewsRequestSchema })
  .get('/reviews', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReviewsModel.GetalistofReviewsQuery,
    headers: ReviewsModel.GetalistofReviewsHeaders,
    response: { 200: ReviewsModel.GetalistofReviewsResponse200 },
    detail: {
      tags: ['Review'],
      summary: 'Get a list of Reviews',
      description: 'Retrieves a list of reviews.',
      operationId: 'GetalistofReviews',
    },
  })
  .post('/reviews', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ReviewsModel.SaveMultipleReviewsHeaders,
    body: ReviewsModel.SaveMultipleReviewsBody,
    response: { 200: ReviewsModel.SaveMultipleReviewsResponse200 },
    detail: {
      tags: ['Review'],
      summary: 'Create Multiple Reviews',
      description: 'Creates multiple reviews.',
      operationId: 'SaveMultipleReviews',
    },
  })
  .delete('/reviews', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ReviewsModel.DeleteMultipleReviewsHeaders,
    body: ReviewsModel.DeleteMultipleReviewsBody,
    response: { 200: ReviewsModel.DeleteMultipleReviewsResponse200 },
    detail: {
      tags: ['Review'],
      summary: 'Delete Multiple Reviews',
      description: 'Deletes multiple reviews at once.',
      operationId: 'DeleteMultipleReviews',
    },
  })
