import { Hono } from 'hono'
import { getBrowseObjectsHandler } from '../routes'

export const browseObjectsHandler = new Hono().get(
  '/browseObjects',
  getBrowseObjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
