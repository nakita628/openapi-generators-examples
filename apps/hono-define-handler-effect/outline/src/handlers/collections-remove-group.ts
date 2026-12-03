import { Hono } from 'hono'
import { postCollectionsRemoveGroupHandler } from '../routes'

export const collectionsRemoveGroupHandler = new Hono().post(
  '/collections.remove_group',
  postCollectionsRemoveGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
