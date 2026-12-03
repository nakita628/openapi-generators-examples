import { Hono } from 'hono'
import { postCollectionsMoveHandler } from '../routes'

export const collectionsMoveHandler = new Hono().post(
  '/collections.move',
  postCollectionsMoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
