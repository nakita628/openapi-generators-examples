import { Hono } from 'hono'
import { postSortCollectionHandler } from '../routes'

export const sortCollectionHandler = new Hono().post(
  '/SortCollection',
  postSortCollectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
