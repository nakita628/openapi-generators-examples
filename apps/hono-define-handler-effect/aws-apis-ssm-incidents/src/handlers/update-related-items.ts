import { Hono } from 'hono'
import { postUpdateRelatedItemsHandler } from '../routes'

export const updateRelatedItemsHandler = new Hono().post(
  '/updateRelatedItems',
  postUpdateRelatedItemsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
