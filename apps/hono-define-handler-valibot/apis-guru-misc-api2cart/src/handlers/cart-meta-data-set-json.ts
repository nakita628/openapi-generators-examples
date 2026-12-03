import { Hono } from 'hono'
import { postCartMetaDataSetJsonHandler } from '../routes'

export const cartMetaDataSetJsonHandler = new Hono().post(
  '/cart.meta_data.set.json',
  postCartMetaDataSetJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
