import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorInvalidIdSchema,
  ErrorInvalidJsonSchema,
  ErrorPrematureRedactionSchema,
  ErrorThrottledSchema,
  ErrorUnauthorizedSchema,
  ErrorUnprovisionedSchema,
  ErrorUnsupportedProductSchema,
  RedactTransactionSchema,
} from '../components'

export const transactionHandler = new Hono().post(
  '/transaction',
  describeRoute({
    description: '',
    operationId: 'redact-message',
    responses: {
      '204': { description: 'Success' },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorUnauthorizedSchema) } },
        description: 'Authentication failure',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(v.union([ErrorPrematureRedactionSchema, ErrorUnprovisionedSchema])),
          },
        },
        description: 'Authorisation denied',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorInvalidIdSchema) } },
        description: 'No such record',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(v.union([ErrorInvalidJsonSchema, ErrorUnsupportedProductSchema])),
          },
        },
        description: 'Invalid JSON body',
      },
      '429': {
        content: { 'application/json': { schema: resolver(ErrorThrottledSchema) } },
        description: 'Rate Limited',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Redact a specific message',
  }),
  validator('json', RedactTransactionSchema),
  (c) => { throw new Error('Not implemented') },
)
