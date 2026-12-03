import { Hono } from 'hono'
import { postCollectionsRemoveUserHandler } from '../routes'

export const collectionsRemoveUserHandler = new Hono().post(
  '/collections.remove_user',
  postCollectionsRemoveUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
