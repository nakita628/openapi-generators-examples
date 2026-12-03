import { Hono } from 'hono'
import { postCollectionsUpdateHandler } from '../routes'

export const collectionsUpdateHandler = new Hono().post(
  '/collections.update',
  postCollectionsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
