import { Hono } from 'hono'
import {
  postSearchFreetextHandler,
  postSearchProductsHandler,
  postSearchProductsCodesHandler,
} from '../routes'

export const searchHandler = new Hono()
  .post(
    '/search/freetext',
    postSearchFreetextHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/products',
    postSearchProductsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/search/products/codes',
    postSearchProductsCodesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
