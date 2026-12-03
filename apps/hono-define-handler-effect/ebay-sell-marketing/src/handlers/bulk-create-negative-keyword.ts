import { Hono } from 'hono'
import { postBulkCreateNegativeKeywordHandler } from '../routes'

export const bulkCreateNegativeKeywordHandler = new Hono().post(
  '/bulk_create_negative_keyword',
  postBulkCreateNegativeKeywordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
