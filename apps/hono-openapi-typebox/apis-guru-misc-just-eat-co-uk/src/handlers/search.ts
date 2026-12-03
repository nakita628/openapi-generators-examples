import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  _4XXErrorSchemaSchema,
  AutoCompleteSearchResponseSchema,
  RestaurantSearchResponseSchema,
  _500ErrorResponseResponse,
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
              schema: resolver(toStandardSchemaV1(AutoCompleteSearchResponseSchema)),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      fault: Type.Optional(
                        Type.Object({
                          errors: Type.Optional(
                            Type.Array(
                              Type.Object({
                                description: Type.Optional(
                                  Type.String({
                                    description:
                                      'Specific details about the error that may assist the you in resolving the issue',
                                  }),
                                ),
                                errorCode: Type.Optional(
                                  Type.String({
                                    description:
                                      'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
                                  }),
                                ),
                                fields: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description: 'An array of invalid query fields',
                                  }),
                                ),
                              }),
                            ),
                          ),
                          faultId: Type.String({
                            description:
                              'A value that helps identify this response back to logs, so we can easily find this specific fault',
                          }),
                          traceId: Type.Optional(
                            Type.String({
                              description:
                                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                            }),
                          ),
                        }),
                      ),
                    },
                    { description: 'A HTTP 4xx error response' },
                  ),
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
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      fault: Type.Optional(
                        Type.Object({
                          faultId: Type.String({
                            description:
                              'A value that helps identify this response back to logs, so we can easily find this specific fault',
                          }),
                          traceId: Type.Optional(
                            Type.String({
                              description:
                                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                            }),
                          ),
                        }),
                      ),
                    },
                    { description: 'Service Unavailable' },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ tenant: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          searchTerm: Type.String(),
          latlong: Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { minItems: 2, maxItems: 2 },
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(RestaurantSearchResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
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
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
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
              schema: resolver(toStandardSchemaV1(_4XXErrorSchemaSchema)),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      fault: Type.Optional(
                        Type.Object({
                          faultId: Type.String({
                            description:
                              'A value that helps identify this response back to logs, so we can easily find this specific fault',
                          }),
                          traceId: Type.Optional(
                            Type.String({
                              description:
                                'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                            }),
                          ),
                        }),
                      ),
                    },
                    { description: 'Service Unavailable' },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ tenant: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          searchTerm: Type.String(),
          latlong: Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { minItems: 2, maxItems: 2 },
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
