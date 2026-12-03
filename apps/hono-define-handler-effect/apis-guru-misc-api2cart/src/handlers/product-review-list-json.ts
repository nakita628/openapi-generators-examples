import { Hono } from 'hono'
import { getProductReviewListJsonHandler } from '../routes'

export const productReviewListJsonHandler = new Hono().get(
  '/product.review.list.json',
  getProductReviewListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
