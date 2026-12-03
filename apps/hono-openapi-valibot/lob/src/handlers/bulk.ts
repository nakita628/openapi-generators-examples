import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('query', v.object({ case: v.optional(v.picklist(['upper', 'proper']), 'upper') })),
    validator('json', MultipleComponentsListSchema),
    validator(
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
