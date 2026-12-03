import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreateLocateRequestSchema,
  ErrorResponseSchema,
  ListLocateQuotesResponseSchema,
  ListLocatesResponseSchema,
  LocateSchema,
  LocateErrorSchema,
  LocateStatusSchema,
} from '../components'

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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListLocatesResponseSchema)),
            },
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
              schema: resolver(Schema.toStandardSchemaV1(LocateErrorSchema)),
            },
          },
          description: 'Invalid locate request.',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Unauthorized' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Authentication headers are missing or invalid. Make sure you authenticate your request with a valid API key.',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'Forbidden' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'User has no access to a resource.',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Internal Server Error' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_token: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'eyJpZCI6IjU1MGU4NDAwLWUyOWItNDFkNC1hNzE2LTQ0NjY1NTQ0MDAwMCJ9Cg',
              ],
            }),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          status: Schema.optionalKey(LocateStatusSchema),
          symbol: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LocateSchema)) },
          },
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
              schema: resolver(Schema.toStandardSchemaV1(LocateErrorSchema)),
            },
          },
          description: 'Invalid locate request.',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Unauthorized' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Authentication headers are missing or invalid. Make sure you authenticate your request with a valid API key.',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'Forbidden' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(LocateErrorSchema)),
            },
          },
          description: 'Cannot complete locate request.',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Internal Server Error' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateLocateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/locates/:locate_id',
    describeRoute({
      description: 'Returns a locate by ID. This endpoint is not available in paper trading.',
      operationId: 'getLocate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LocateSchema)) },
          },
          description: 'Returns the requested locate.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                invalid_input: { value: { code: 'invalid_input', message: 'invalid input' } },
              },
              schema: resolver(Schema.toStandardSchemaV1(LocateErrorSchema)),
            },
          },
          description: 'Invalid locate request.',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Unauthorized' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Authentication headers are missing or invalid. Make sure you authenticate your request with a valid API key.',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'Forbidden' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'User has no access to a resource.',
        },
        '404': {
          content: {
            'application/json': {
              example: { message: 'locate not found' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Not found',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Internal Server Error' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
      Schema.toStandardSchemaV1(Schema.Struct({ locate_id: Schema.String.check(Schema.isUUID()) })),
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
              schema: resolver(Schema.toStandardSchemaV1(ListLocateQuotesResponseSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(LocateErrorSchema)),
            },
          },
          description: 'Invalid locate quote request.',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'Unauthorized' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Authentication headers are missing or invalid. Make sure you authenticate your request with a valid API key.',
        },
        '403': {
          content: {
            'application/json': {
              example: { message: 'Forbidden' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'User has no access to a resource.',
        },
        '500': {
          content: {
            'application/json': {
              example: { message: 'Internal Server Error' },
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description:
            'Internal server error. We recommend retrying these later. If the issue persists, please contact us on Slack or on the Community Forum.',
        },
      },
      summary: 'Get Locate Quotes',
      tags: ['Locates'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ symbols: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
