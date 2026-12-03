import { Elysia, t } from 'elysia'
import { ReviewsModel } from './model'

export const reviews = new Elysia()
  .get('/reviews', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReviewsModel.getReviewsQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['reviews : Find and modify reviews '],
      summary:
        'Find reviews for a particular App and marketplace. Results are automatically paginated when limit is set',
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
      operationId: 'getReviews',
    },
  })
  .post('/reviews', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReviewsModel.postReviewsQuery,
    response: { 400: t.Void(), 403: t.Void(), 409: t.Void(), default: t.Void() },
    detail: {
      tags: ['reviews : Find and modify reviews '],
      summary: 'Post a review from a User and returns the new post',
      description:
        '- Only authenticated users are able to post reviews\n- Returns the newly created review\n',
      operationId: 'postReviews',
    },
  })
  .get('/reviews/:reviewId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReviewsModel.getReviewsByReviewIdParams,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['reviews : Find and modify reviews '],
      summary: 'Find a Review within a particular App and marketplace',
      operationId: 'getReviewsByReviewId',
    },
  })
  .post('/reviews/:reviewId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReviewsModel.postReviewsByReviewIdParams,
    query: ReviewsModel.postReviewsByReviewIdQuery,
    response: { 400: t.Void(), 403: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['reviews : Find and modify reviews '],
      summary: 'Update a review from a User and returns the new post',
      description:
        '- Only the review author is able to update their review\n- Returns the newly updated review\n',
      operationId: 'postReviewsByReviewId',
    },
  })
  .delete('/reviews/:reviewId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReviewsModel.deleteReviewsByReviewIdParams,
    query: ReviewsModel.deleteReviewsByReviewIdQuery,
    response: { 400: t.Void() },
    detail: {
      tags: ['reviews : Find and modify reviews '],
      summary: 'Remove a review',
      description: '- Only the review author is able to remove their review\n',
      operationId: 'deleteReviewsByReviewId',
    },
  })
  .patch('/reviews/:reviewId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReviewsModel.patchReviewsByReviewIdParams,
    query: ReviewsModel.patchReviewsByReviewIdQuery,
    response: { 400: t.Void(), 403: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['reviews : Find and modify reviews '],
      summary: 'Update a review fields',
      description:
        '- Only the review author is able to update their review\n- Returns the newly updated review\n',
      operationId: 'patchReviewsByReviewId',
    },
  })
