import { Hono } from 'hono'
import { postCollectionStartsWithStringHandler } from '../routes'

export const collectionStartsWithStringHandler = new Hono().post(
  '/CollectionStartsWithString',
  postCollectionStartsWithStringHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
