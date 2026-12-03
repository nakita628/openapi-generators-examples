import { Hono } from 'hono'
import { deleteCartMetaDataUnsetJsonHandler } from '../routes'

export const cartMetaDataUnsetJsonHandler = new Hono().delete(
  '/cart.meta_data.unset.json',
  deleteCartMetaDataUnsetJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
