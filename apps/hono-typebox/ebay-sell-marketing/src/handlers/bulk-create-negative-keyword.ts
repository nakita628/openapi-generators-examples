import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { BulkCreateNegativeKeywordRequestSchema } from '../components'

export const bulkCreateNegativeKeywordHandler = new Hono().post(
  '/bulk_create_negative_keyword',
  tbValidator('json', BulkCreateNegativeKeywordRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
