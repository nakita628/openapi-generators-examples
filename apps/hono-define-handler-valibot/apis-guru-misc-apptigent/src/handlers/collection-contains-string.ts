import { Hono } from 'hono'
import { postCollectionContainsStringHandler } from '../routes'

export const collectionContainsStringHandler = new Hono().post(
  '/CollectionContainsString',
  postCollectionContainsStringHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
