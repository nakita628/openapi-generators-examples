import { Hono } from 'hono'
import { postCollectionsCreateHandler } from '../routes'

export const collectionsCreateHandler = new Hono().post(
  '/collections.create',
  postCollectionsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
