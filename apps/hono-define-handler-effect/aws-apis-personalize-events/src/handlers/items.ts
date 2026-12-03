import { Hono } from 'hono'
import { postItemsHandler } from '../routes'

export const itemsHandler = new Hono().post(
  '/items',
  postItemsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
