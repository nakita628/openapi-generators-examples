import { Hono } from 'hono'
import {
  getReviewsHandler,
  postReviewsHandler,
  getReviewsReviewIdHandler,
  postReviewsReviewIdHandler,
  deleteReviewsReviewIdHandler,
  patchReviewsReviewIdHandler,
} from '../routes'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    getReviewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reviews',
    postReviewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reviews/:reviewId',
    getReviewsReviewIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reviews/:reviewId',
    postReviewsReviewIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reviews/:reviewId',
    deleteReviewsReviewIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/reviews/:reviewId',
    patchReviewsReviewIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
