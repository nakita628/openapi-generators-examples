import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateLocateRequestSchema,
  ErrorResponseSchema,
  ListLocateQuotesResponseSchema,
  ListLocatesResponseSchema,
  LocateSchema,
  LocateErrorSchema,
  LocateStatusSchema,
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

export const v1Handler = new Hono()
  .get(
    '/v1/locates',
    describeRoute({
      description:
        'Returns locates filtered by status, symbol, or date range. Results are sorted by `created_at` descending, with `id` descending as the tie-breaker. This endpoint is not available in paper trading.',
      operationId: 'listLocates',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListLocatesResponseSchema)) },
          },
          description:
            'Returns a list of locates for the account, or an empty list if no locates are found.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_input: { value: { code: 'invalid_input', message: 'invalid input' } },
              },
              schema: resolver(toStandardSchemaV1(LocateErrorSchema)),
            },
          },
          description: 'Invalid locate request.',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Unauthorized' },
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Authentication headers are missing or invalid. Make sure you authenticate your request with a valid API key.',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'Forbidden' },
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'User has no access to a resource.',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Internal Server Error' },
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Internal server error. We recommend retrying these later. If the issue persists, please contact us on Slack or on the Community Forum.',
        },
      },
      summary: 'List Locates',
      tags: ['Locates'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_token: Type.Optional(
            Type.String({
              examples: ['eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg'],
            }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 10000,
                () => 'must be <= 10000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(LocateStatusSchema),
          symbol: Type.Optional(Type.String()),
          start: Type.Optional(Type.String({ format: 'date' })),
          end: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/locates',
    describeRoute({
      description:
        'Creates a locate request for a short sale. This endpoint is not available in paper trading.\n\n**Idempotency**: Reusing the same key with the same request returns the original\nlocate response. Reusing the same key with a different request returns HTTP 422.\n',
      operationId: 'createLocates',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocateSchema)) } },
          description: 'Created',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_input: {
                  value: {
                    code: 'invalid_input',
                    message: 'invalid input: quantity must be in round lots of 100',
                  },
                },
                invalid_limit_price: {
                  value: { code: 'invalid_limit_price', message: 'invalid limit_price' },
                },
                invalid_request_body: {
                  value: { code: 'invalid_request_body', message: 'invalid request body' },
                },
              },
              schema: resolver(toStandardSchemaV1(LocateErrorSchema)),
            },
          },
          description: 'Invalid locate request.',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Unauthorized' },
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Authentication headers are missing or invalid. Make sure you authenticate your request with a valid API key.',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'Forbidden' },
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'User has no access to a resource.',
        },
        '422': {
          content: {
            'application/json': {
              examples: {
                easy_to_borrow: {
                  value: {
                    code: 'easy_to_borrow',
                    message: 'security is easy-to-borrow and does not require a locate',
                  },
                },
                idempotency_key_conflict: {
                  value: {
                    code: 'idempotency_key_conflict',
                    message: 'idempotency key was already used with a different request',
                  },
                },
                insufficient_buying_power: {
                  value: {
                    code: 'insufficient_buying_power',
                    message: 'insufficient buying power to cover locate fee',
                  },
                },
                quote_unavailable: {
                  value: {
                    code: 'quote_unavailable',
                    message: 'locate quote is unavailable for this symbol',
                  },
                },
                symbol_not_found: {
                  value: { code: 'symbol_not_found', message: 'symbol not found' },
                },
                threshold_security: {
                  value: {
                    code: 'threshold_security',
                    message: 'security is on the threshold list and cannot be located',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(LocateErrorSchema)),
            },
          },
          description: 'Cannot complete locate request.',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Internal Server Error' },
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Internal server error. We recommend retrying these later. If the issue persists, please contact us on Slack or on the Community Forum.',
        },
      },
      summary: 'Create Locate',
      tags: ['Locates'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'idempotency-key': Type.Optional(Type.String({ maxLength: 128 })) }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateLocateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/locates/:locate_id',
    describeRoute({
      description: 'Returns a locate by ID. This endpoint is not available in paper trading.',
      operationId: 'getLocate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocateSchema)) } },
          description: 'Returns the requested locate.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_input: { value: { code: 'invalid_input', message: 'invalid input' } },
              },
              schema: resolver(toStandardSchemaV1(LocateErrorSchema)),
            },
          },
          description: 'Invalid locate request.',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Unauthorized' },
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Authentication headers are missing or invalid. Make sure you authenticate your request with a valid API key.',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'Forbidden' },
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'User has no access to a resource.',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'locate not found' },
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Internal Server Error' },
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Internal server error. We recommend retrying these later. If the issue persists, please contact us on Slack or on the Community Forum.',
        },
      },
      summary: 'Get Locate',
      tags: ['Locates'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ locate_id: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/locates/quotes',
    describeRoute({
      description:
        'Returns locate availability and pricing for one or more symbols. This endpoint is not available in paper trading.',
      operationId: 'listLocateQuotes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListLocateQuotesResponseSchema)),
            },
          },
          description: 'Returns locate quotes for the requested symbols.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_symbols: {
                  value: {
                    code: 'invalid_symbols',
                    message: 'symbols must contain at most 100 unique symbols',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(LocateErrorSchema)),
            },
          },
          description: 'Invalid locate quote request.',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Unauthorized' },
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Authentication headers are missing or invalid. Make sure you authenticate your request with a valid API key.',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'Forbidden' },
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'User has no access to a resource.',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Internal Server Error' },
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Internal server error. We recommend retrying these later. If the issue persists, please contact us on Slack or on the Community Forum.',
        },
      },
      summary: 'Get Locate Quotes',
      tags: ['Locates'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ symbols: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
