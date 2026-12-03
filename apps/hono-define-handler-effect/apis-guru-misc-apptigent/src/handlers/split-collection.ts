import { Hono } from 'hono'
import { postSplitCollectionHandler } from '../routes'

export const splitCollectionHandler = new Hono().post(
  '/SplitCollection',
  postSplitCollectionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
