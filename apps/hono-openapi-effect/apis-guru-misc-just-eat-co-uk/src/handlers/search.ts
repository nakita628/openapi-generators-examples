import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  _4XXErrorSchemaSchema,
  AutoCompleteSearchResponseSchema,
  RestaurantSearchResponseSchema,
  _500ErrorResponseResponse,
} from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/autocomplete/:tenant',
    describeRoute({
      description:
        'Provides auto-completed search terms for restaurants, cuisines and products available in a given location.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AutoCompleteSearchResponseSchema)),
            },
          },
          description: 'Success',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'Validation failed on one or more fields',
                    errorCode: 400,
                    fields: ['latlong'],
                  },
                ],
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    fault: Schema.optionalKey(
                      Schema.Struct({
                        errors: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              description: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Specific details about the error that may assist the you in resolving the issue',
                                }),
                              ),
                              errorCode: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
                                }),
                              ),
                              fields: Schema.optionalKey(
                                Schema.Array(Schema.String).annotate({
                                  description: 'An array of invalid query fields',
                                }),
                              ),
                            }),
                          ),
                        ),
                        faultId: Schema.String.annotate({
                          description:
                            'A value that helps identify this response back to logs, so we can easily find this specific fault',
                        }),
                        traceId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                          }),
                        ),
                      }),
                    ),
                  }).annotate({ description: 'A HTTP 4xx error response' }),
                ),
              ),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ errorCode: '401' }],
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '500': _500ErrorResponseResponse,
        '503': {
          content: {
            'application/json': {
              example: {
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    fault: Schema.optionalKey(
                      Schema.Struct({
                        faultId: Schema.String.annotate({
                          description:
                            'A value that helps identify this response back to logs, so we can easily find this specific fault',
                        }),
                        traceId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                          }),
                        ),
                      }),
                    ),
                  }).annotate({ description: 'Service Unavailable' }),
                ),
              ),
            },
          },
          description: 'Service Unavailable',
        },
      },
      summary: 'Get auto-completed search terms',
      tags: ['Search', 'publicly-accessible'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchTerm: Schema.String,
          latlong: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
              ).check(Schema.isBetweenLength(2, 2)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/restaurants/:tenant',
    describeRoute({
      description:
        'Get restaurants available in a given lat-long which match a search term.\r\nMatches can be found against the name, a cuisine or a product.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RestaurantSearchResponseSchema)),
            },
          },
          description: 'Success',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'Validation failed on one or more fields',
                    errorCode: 400,
                    fields: ['latlong'],
                  },
                ],
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ errorCode: '401' }],
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '422': {
          content: {
            'application/json': {
              example: {
                errors: [{ errorCode: '422' }],
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Unprocessable Entity - search term rejected',
        },
        '500': _500ErrorResponseResponse,
        '503': {
          content: {
            'application/json': {
              example: {
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    fault: Schema.optionalKey(
                      Schema.Struct({
                        faultId: Schema.String.annotate({
                          description:
                            'A value that helps identify this response back to logs, so we can easily find this specific fault',
                        }),
                        traceId: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                          }),
                        ),
                      }),
                    ),
                  }).annotate({ description: 'Service Unavailable' }),
                ),
              ),
            },
          },
          description: 'Service Unavailable',
        },
      },
      summary: 'Search restaurants',
      tags: ['Search', 'publicly-accessible'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchTerm: Schema.String,
          latlong: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                ),
              ).check(Schema.isBetweenLength(2, 2)),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
