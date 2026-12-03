import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  MultipleComponentsSchema,
  MultipleComponentsListSchema,
  MultipleComponentsIntlSchema,
  IntlVerificationsPayloadSchema,
  UsVerificationsErrorResponse,
  BulkUsVerificationsResponse,
  IntlVerificationsErrorResponse,
  BulkIntlVerificationsResponse,
} from '../components'

export const bulkHandler = new Hono()
  .post(
    '/bulk/us_verifications',
    describeRoute({
      operationId: 'bulk_us_verifications',
      summary: 'Bulk Verify',
      description:
        'Verify a list of US or US territory addresses _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
      tags: ['US Verifications'],
      responses: { '200': BulkUsVerificationsResponse, default: UsVerificationsErrorResponse },
    }),
    validator('query', type({ 'case?': "'upper' | 'proper'" })),
    validator('json', MultipleComponentsListSchema),
    validator(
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
    describeRoute({
      operationId: 'bulk_intl_verifications',
      summary: 'Bulk Verify',
      description:
        'Verify a list of international (except US or US territories) address _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
      tags: ['Intl Verifications'],
      responses: { '200': BulkIntlVerificationsResponse, default: IntlVerificationsErrorResponse },
    }),
    validator('json', IntlVerificationsPayloadSchema),
    validator(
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
