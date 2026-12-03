import { Hono } from 'hono'
import { getCartMetaDataListJsonHandler } from '../routes'

export const cartMetaDataListJsonHandler = new Hono().get(
  '/cart.meta_data.list.json',
  getCartMetaDataListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
