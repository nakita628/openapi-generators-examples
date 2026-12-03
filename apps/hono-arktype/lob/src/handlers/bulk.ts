import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  MultipleComponentsSchema,
  MultipleComponentsListSchema,
  MultipleComponentsIntlSchema,
  IntlVerificationsPayloadSchema,
} from '../components'

export const bulkHandler = new Hono()
  .post(
    '/bulk/us_verifications',
    sValidator('query', type({ 'case?': "'upper' | 'proper'" })),
    sValidator('json', MultipleComponentsListSchema),
    sValidator(
      'form',
      type({
        addresses: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(MultipleComponentsSchema).array()).and(type('1 <= unknown[] <= 20')),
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
      type({
        addresses: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(MultipleComponentsIntlSchema).array()).and(type('1 <= unknown[] <= 20')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
