import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BulkCreateNegativeKeywordRequestSchema } from '../components'

export const bulkCreateNegativeKeywordHandler = new Hono().post(
  '/bulk_create_negative_keyword',
  sValidator(
    'json',
    v.pipe(
      BulkCreateNegativeKeywordRequestSchema,
      v.description(
        'A type that defines the fields for the bulk request to create negative keywords.',
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
