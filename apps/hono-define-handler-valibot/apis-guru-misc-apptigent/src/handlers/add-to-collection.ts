import { Hono } from 'hono'
import { postAddToCollectionHandler } from '../routes'

export const addToCollectionHandler = new Hono().post(
  '/AddToCollection',
  postAddToCollectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
