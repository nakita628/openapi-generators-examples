import { Hono } from 'hono'
import { postRemoveFromCollectionHandler } from '../routes'

export const removeFromCollectionHandler = new Hono().post(
  '/RemoveFromCollection',
  postRemoveFromCollectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
