import { Hono } from 'hono'
import {
  postReviewHandler,
  getReviewReviewIdHandler,
  deleteReviewReviewIdHandler,
  patchReviewReviewIdHandler,
} from '../routes'

export const reviewHandler = new Hono()
  .post(
    '/review',
    postReviewHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/review/:reviewId',
    getReviewReviewIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/review/:reviewId',
    deleteReviewReviewIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/review/:reviewId',
    patchReviewReviewIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
