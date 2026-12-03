import { Hono } from 'hono'
import { getBulkLookupHandler } from '../routes'

export const bulkLookupHandler = new Hono().get(
  '/BulkLookup',
  getBulkLookupHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
