import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(AutoCompleteSearchResponseSchema) } },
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
                type({
                  'fault?': type({
                    'errors?': type(
                      type({
                        'description?': type('string').describe(
                          'Specific details about the error that may assist the you in resolving the issue',
                        ),
                        'errorCode?': type('string').describe(
                          'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
                        ),
                        'fields?': type('string[]').describe('An array of invalid query fields'),
                      }),
                    ).array(),
                    faultId: type('string').describe(
                      'A value that helps identify this response back to logs, so we can easily find this specific fault',
                    ),
                    'traceId?': type('string').describe(
                      'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                    ),
                  }),
                }).describe('A HTTP 4xx error response'),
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
              schema: resolver(_4XXErrorSchemaSchema),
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
                type({
                  'fault?': type({
                    faultId: type('string').describe(
                      'A value that helps identify this response back to logs, so we can easily find this specific fault',
                    ),
                    'traceId?': type('string').describe(
                      'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                    ),
                  }),
                }).describe('Service Unavailable'),
              ),
            },
          },
          description: 'Service Unavailable',
        },
      },
      summary: 'Get auto-completed search terms',
      tags: ['Search', 'publicly-accessible'],
    }),
    validator('param', type({ tenant: 'string' })),
    validator(
      'query',
      type({
        searchTerm: 'string',
        latlong: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ).array(),
          ).and(type('unknown[] == 2')),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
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
          content: { 'application/json': { schema: resolver(RestaurantSearchResponseSchema) } },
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
              schema: resolver(_4XXErrorSchemaSchema),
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
              schema: resolver(_4XXErrorSchemaSchema),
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
              schema: resolver(_4XXErrorSchemaSchema),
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
                type({
                  'fault?': type({
                    faultId: type('string').describe(
                      'A value that helps identify this response back to logs, so we can easily find this specific fault',
                    ),
                    'traceId?': type('string').describe(
                      'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                    ),
                  }),
                }).describe('Service Unavailable'),
              ),
            },
          },
          description: 'Service Unavailable',
        },
      },
      summary: 'Search restaurants',
      tags: ['Search', 'publicly-accessible'],
    }),
    validator('param', type({ tenant: 'string' })),
    validator(
      'query',
      type({
        searchTerm: 'string',
        latlong: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            ).array(),
          ).and(type('unknown[] == 2')),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
