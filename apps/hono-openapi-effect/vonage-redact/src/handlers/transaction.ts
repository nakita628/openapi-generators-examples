import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorUnauthorizedSchema)),
          },
        },
        description: 'Authentication failure',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([ErrorPrematureRedactionSchema, ErrorUnprovisionedSchema]),
              ),
            ),
          },
        },
        description: 'Authorisation denied',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorInvalidIdSchema)) },
        },
        description: 'No such record',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Union([ErrorInvalidJsonSchema, ErrorUnsupportedProductSchema]),
              ),
            ),
          },
        },
        description: 'Invalid JSON body',
      },
      '429': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorThrottledSchema)) },
        },
        description: 'Rate Limited',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Redact a specific message',
  }),
  validator('json', Schema.toStandardSchemaV1(RedactTransactionSchema)),
  (c) => { throw new Error('Not implemented') },
)
