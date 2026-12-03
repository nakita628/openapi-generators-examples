import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  MultipleComponentsSchema,
  MultipleComponentsListSchema,
  MultipleComponentsIntlSchema,
  IntlVerificationsPayloadSchema,
} from '../components'

export const bulkHandler = new Hono()
  .post(
    '/bulk/us_verifications',
    sValidator('query', v.object({ case: v.optional(v.picklist(['upper', 'proper']), 'upper') })),
    sValidator('json', MultipleComponentsListSchema),
    sValidator(
      'form',
      v.object({
        addresses: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(MultipleComponentsSchema),
          v.minLength(1),
          v.maxLength(20),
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
      v.object({
        addresses: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(MultipleComponentsIntlSchema),
          v.minLength(1),
          v.maxLength(20),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
