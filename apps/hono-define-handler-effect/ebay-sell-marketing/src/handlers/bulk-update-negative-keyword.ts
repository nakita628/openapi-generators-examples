import { Hono } from 'hono'
import { postBulkUpdateNegativeKeywordHandler } from '../routes'

export const bulkUpdateNegativeKeywordHandler = new Hono().post(
  '/bulk_update_negative_keyword',
  postBulkUpdateNegativeKeywordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
