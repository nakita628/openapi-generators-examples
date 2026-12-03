import { Hono } from 'hono'
import { putBulkHandler, postBulkHandler } from '../routes'

export const bulkHandler = new Hono()
  .put(
    '/_bulk',
    putBulkHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_bulk',
    postBulkHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
