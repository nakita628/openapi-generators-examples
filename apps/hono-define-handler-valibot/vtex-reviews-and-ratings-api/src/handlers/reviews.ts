import { Hono } from 'hono'
import { getReviewsHandler, postReviewsHandler, deleteReviewsHandler } from '../routes'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    getReviewsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reviews',
    postReviewsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reviews',
    deleteReviewsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
