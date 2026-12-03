import { Hono } from 'hono'
import { postBulkHandler } from '../routes'

export const bulkHandler = new Hono().post(
  '/bulk',
  postBulkHandler(async (c) => { throw new Error('Not implemented') }),
)
