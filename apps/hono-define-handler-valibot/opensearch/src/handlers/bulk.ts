import { Hono } from 'hono'
import {
  putBulkHandler,
  postBulkHandler,
  putBulkStreamHandler,
  postBulkStreamHandler,
} from '../routes'

export const bulkHandler = new Hono()
  .put(
    '/_bulk',
    putBulkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_bulk',
    postBulkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_bulk/stream',
    putBulkStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_bulk/stream',
    postBulkStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
