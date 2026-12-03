import { Hono } from 'hono'
import { postListRelatedItemsHandler } from '../routes'

export const listRelatedItemsHandler = new Hono().post(
  '/listRelatedItems',
  postListRelatedItemsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
