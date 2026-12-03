import { Hono } from 'hono'
import { getReviewIdsHandler } from '../routes'

export const reviewIdsHandler = new Hono().get(
  '/review_ids',
  getReviewIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
