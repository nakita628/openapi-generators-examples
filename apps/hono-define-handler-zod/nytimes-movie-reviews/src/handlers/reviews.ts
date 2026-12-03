import { Hono } from 'hono'
import { getReviewsSearchJsonHandler, getReviewsResourceTypeJsonHandler } from '../routes'

export const reviewsHandler = new Hono()
  .get(
    '/reviews/search.json',
    getReviewsSearchJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reviews/:resource-type.json',
    getReviewsResourceTypeJsonHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
