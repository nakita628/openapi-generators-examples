import { Hono } from 'hono'
import { getReviewsFormatHandler } from '../routes'

export const reviewsFormatHandler = new Hono().get(
  '/reviews.:format',
  getReviewsFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
