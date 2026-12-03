import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  MultipleComponentsSchema,
  MultipleComponentsListSchema,
  MultipleComponentsIntlSchema,
  IntlVerificationsPayloadSchema,
} from '../components'

export const bulkHandler = new Hono()
  .post(
    '/bulk/us_verifications',
    sValidator(
      'query',
      z.object({ case: z.enum(['upper', 'proper']).default('upper').exactOptional() }),
    ),
    sValidator('json', MultipleComponentsListSchema),
    sValidator(
      'form',
      z.object({
        addresses: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MultipleComponentsSchema).min(1).max(20),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bulk/intl_verifications',
    sValidator('json', IntlVerificationsPayloadSchema),
    sValidator(
      'form',
      z.object({
        addresses: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MultipleComponentsIntlSchema).min(1).max(20),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
