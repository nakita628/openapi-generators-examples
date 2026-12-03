import { Hono } from 'hono'
import { postCollectionEndsWithStringHandler } from '../routes'

export const collectionEndsWithStringHandler = new Hono().post(
  '/CollectionEndsWithString',
  postCollectionEndsWithStringHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
