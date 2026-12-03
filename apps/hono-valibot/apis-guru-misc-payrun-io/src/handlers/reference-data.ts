import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const referenceDataHandler = new Hono().get(
  '/ReferenceData/JournalExpressionDataTable',
  sValidator(
    'header',
    v.object({
      authorization: v.optional(v.string(), 'Auto'),
      'api-version': v.optional(v.string(), 'default'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
