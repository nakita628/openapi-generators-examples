import { Hono } from 'hono'
import { postReviewsViewedHandler, postReviewsDeleteHandler } from '../routes'

export const reviewsHandler = new Hono()
  .post(
    '/reviews/viewed',
    postReviewsViewedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reviews/delete',
    postReviewsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
