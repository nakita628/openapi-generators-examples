import { Hono } from 'hono'
import {
  getProductsReviewsIdHandler,
  putProductsReviewsIdHandler,
  getProductsSlugReviewsHandler,
  postProductsSlugReviewsHandler,
} from '../routes'

export const productsHandler = new Hono()
  .get(
    '/products/reviews/:id',
    getProductsReviewsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/products/reviews/:id',
    putProductsReviewsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/products/:slug/reviews',
    getProductsSlugReviewsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/products/:slug/reviews',
    postProductsSlugReviewsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
