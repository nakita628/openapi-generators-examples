import { Hono } from 'hono'
import { postGetStoresUnderAccountHandler } from '../routes'

export const getStoresUnderAccountHandler = new Hono().post(
  '/getStoresUnderAccount',
  postGetStoresUnderAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
