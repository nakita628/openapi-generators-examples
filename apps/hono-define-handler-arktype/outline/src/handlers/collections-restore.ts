import { Hono } from 'hono'
import { postCollectionsRestoreHandler } from '../routes'

export const collectionsRestoreHandler = new Hono().post(
  '/collections.restore',
  postCollectionsRestoreHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
