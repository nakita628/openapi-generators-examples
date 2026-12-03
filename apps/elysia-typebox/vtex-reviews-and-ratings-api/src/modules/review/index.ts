import { Elysia } from 'elysia'
import { SaveReviewRequestSchema } from '../../components/schemas'
import { ReviewModel } from './model'

export const review = new Elysia()
  .model({ SaveReviewRequest: SaveReviewRequestSchema })
  .post('/review', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ReviewModel.SaveReviewHeaders,
    body: 'SaveReviewRequest',
    response: { 200: ReviewModel.SaveReviewResponse200 },
    detail: {
      tags: ['Review'],
      summary: 'Create a Review',
      description: 'Creates a single review',
      operationId: 'SaveReview',
    },
  })
  .get('/review/:reviewId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReviewModel.GetReviewbyReviewIdParams,
    headers: ReviewModel.GetReviewbyReviewIdHeaders,
    response: { 200: ReviewModel.GetReviewbyReviewIdResponse200 },
    detail: {
      tags: ['Review'],
      summary: 'Get Review by Review ID',
      description: 'Retrieves information of a product review by its ID.',
      operationId: 'GetReviewbyReviewId',
    },
  })
  .delete('/review/:reviewId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReviewModel.DeleteReviewParams,
    headers: ReviewModel.DeleteReviewHeaders,
    response: { 200: ReviewModel.DeleteReviewResponse200 },
    detail: {
      tags: ['Review'],
      summary: 'Delete Review',
      description: 'Deletes an existing review.',
      operationId: 'DeleteReview',
    },
  })
  .patch('/review/:reviewId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ReviewModel.EditReviewParams,
    headers: ReviewModel.EditReviewHeaders,
    body: ReviewModel.EditReviewBody,
    response: { 200: ReviewModel.EditReviewResponse200 },
    detail: {
      tags: ['Review'],
      summary: 'Update a Review',
      description: 'Updates the information of a review.',
      operationId: 'EditReview',
    },
  })
