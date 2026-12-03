import { Hono } from 'hono'
import { postCloseStoresHandler } from '../routes'

export const closeStoresHandler = new Hono().post(
  '/closeStores',
  postCloseStoresHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
