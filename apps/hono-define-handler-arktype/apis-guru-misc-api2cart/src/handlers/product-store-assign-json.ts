import { Hono } from 'hono'
import { postProductStoreAssignJsonHandler } from '../routes'

export const productStoreAssignJsonHandler = new Hono().post(
  '/product.store.assign.json',
  postProductStoreAssignJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
