import { Hono } from 'hono'
import { postStoreDetailHandler } from '../routes'

export const storeDetailHandler = new Hono().post(
  '/storeDetail',
  postStoreDetailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
