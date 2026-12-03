import { Hono } from 'hono'
import {
  getReviewsIndexHandler,
  postReviewsIndexHandler,
  getReviewsIdIndexHandler,
} from '../routes'

export const reviewsHandler = new Hono()
  .get(
    '/reviews/',
    getReviewsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reviews/',
    postReviewsIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reviews/:id/',
    getReviewsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
