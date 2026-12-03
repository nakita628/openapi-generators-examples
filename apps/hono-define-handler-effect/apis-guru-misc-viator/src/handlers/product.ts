import { Hono } from 'hono'
import { getProductHandler, getProductPhotosHandler, getProductReviewsHandler } from '../routes'

export const productHandler = new Hono()
  .get(
    '/product',
    getProductHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/product/photos',
    getProductPhotosHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/product/reviews',
    getProductReviewsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
