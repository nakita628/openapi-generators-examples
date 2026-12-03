import { Hono } from 'hono'
import { postCountCollectionHandler } from '../routes'

export const countCollectionHandler = new Hono().post(
  '/CountCollection',
  postCountCollectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
