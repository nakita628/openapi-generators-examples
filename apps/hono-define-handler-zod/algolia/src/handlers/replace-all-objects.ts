import { Hono } from 'hono'
import { getReplaceAllObjectsHandler } from '../routes'

export const replaceAllObjectsHandler = new Hono().get(
  '/replaceAllObjects',
  getReplaceAllObjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
