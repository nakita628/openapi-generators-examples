import { Hono } from 'hono'
import { postCollectionsDeleteHandler } from '../routes'

export const collectionsDeleteHandler = new Hono().post(
  '/collections.delete',
  postCollectionsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
