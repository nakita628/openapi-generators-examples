import { Hono } from 'hono'
import { postCollectionsAddGroupHandler } from '../routes'

export const collectionsAddGroupHandler = new Hono().post(
  '/collections.add_group',
  postCollectionsAddGroupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
