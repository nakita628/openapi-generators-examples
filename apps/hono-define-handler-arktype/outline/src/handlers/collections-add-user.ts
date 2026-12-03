import { Hono } from 'hono'
import { postCollectionsAddUserHandler } from '../routes'

export const collectionsAddUserHandler = new Hono().post(
  '/collections.add_user',
  postCollectionsAddUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
