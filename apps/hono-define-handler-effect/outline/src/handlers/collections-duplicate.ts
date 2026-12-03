import { Hono } from 'hono'
import { postCollectionsDuplicateHandler } from '../routes'

export const collectionsDuplicateHandler = new Hono().post(
  '/collections.duplicate',
  postCollectionsDuplicateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
