import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const transactionHandler = new Hono().post(
  '/transaction',
  describeRoute({
    description: '',
    operationId: 'redact-message',
    responses: {
      '204': { description: 'Success' },
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorUnauthorizedSchema)) },
        },
        description: 'Authentication failure',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Union([ErrorPrematureRedactionSchema, ErrorUnprovisionedSchema]),
              ),
            ),
          },
        },
        description: 'Authorisation denied',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorInvalidIdSchema)) },
        },
        description: 'No such record',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Union([ErrorInvalidJsonSchema, ErrorUnsupportedProductSchema]),
              ),
            ),
          },
        },
        description: 'Invalid JSON body',
      },
      '429': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorThrottledSchema)) },
        },
        description: 'Rate Limited',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Redact a specific message',
  }),
  validator('json', toStandardSchemaV1(RedactTransactionSchema)),
  (c) => { throw new Error('Not implemented') },
)
