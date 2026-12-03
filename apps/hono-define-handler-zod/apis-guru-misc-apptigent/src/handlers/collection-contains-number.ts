import { Hono } from 'hono'
import { postCollectionContainsNumberHandler } from '../routes'

export const collectionContainsNumberHandler = new Hono().post(
  '/CollectionContainsNumber',
  postCollectionContainsNumberHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
