import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BulkUpdateNegativeKeywordRequestSchema } from '../components'

export const bulkUpdateNegativeKeywordHandler = new Hono().post(
  '/bulk_update_negative_keyword',
  sValidator(
    'json',
    v.pipe(
      BulkUpdateNegativeKeywordRequestSchema,
      v.description(
        'A type that defines the fields for the bulk request to update negative keyword statuses.',
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
