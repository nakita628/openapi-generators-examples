import { Hono } from 'hono'
import { postCollectionsInfoHandler } from '../routes'

export const collectionsInfoHandler = new Hono().post(
  '/collections.info',
  postCollectionsInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
