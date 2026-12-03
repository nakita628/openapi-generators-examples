import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { BulkUpdateNegativeKeywordRequestSchema } from '../components'

export const bulkUpdateNegativeKeywordHandler = new Hono().post(
  '/bulk_update_negative_keyword',
  tbValidator('json', BulkUpdateNegativeKeywordRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
