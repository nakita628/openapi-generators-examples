import { Hono } from 'hono'
import { postCollectionsArchiveHandler } from '../routes'

export const collectionsArchiveHandler = new Hono().post(
  '/collections.archive',
  postCollectionsArchiveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
