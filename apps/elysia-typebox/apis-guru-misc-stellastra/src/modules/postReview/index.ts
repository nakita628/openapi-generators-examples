import { Elysia } from 'elysia'
import { PostReviewModel } from './model'

export const postReview = new Elysia().post('/post-review', ({ query, body }) => { throw new Error('Not implemented') }, {
  query: PostReviewModel.postPostReviewQuery,
  body: PostReviewModel.postPostReviewBody,
  response: {
    200: PostReviewModel.postPostReviewResponse200,
    400: PostReviewModel.postPostReviewResponse400,
    401: PostReviewModel.postPostReviewResponse401,
    403: PostReviewModel.postPostReviewResponse403,
  },
  detail: {
    tags: [],
    summary: "Posts the user's review to Stellastra",
    operationId: 'postPostReview',
  },
})
