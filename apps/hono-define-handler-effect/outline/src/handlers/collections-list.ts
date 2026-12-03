import { Hono } from 'hono'
import { postCollectionsListHandler } from '../routes'

export const collectionsListHandler = new Hono().post(
  '/collections.list',
  postCollectionsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
