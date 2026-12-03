import { Hono } from 'hono'
import {
  getProductHandler,
  postProductHandler,
  getProductProductNumberHandler,
  postProductProductNumberHandler,
  deleteProductProductNumberHandler,
} from '../routes'

export const productHandler = new Hono()
  .get(
    '/product',
    getProductHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/product',
    postProductHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/product/:productNumber',
    getProductProductNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/product/:productNumber',
    postProductProductNumberHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/product/:productNumber',
    deleteProductProductNumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
