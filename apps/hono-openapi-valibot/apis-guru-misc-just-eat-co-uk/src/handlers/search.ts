import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.pipe(
                  v.partial(
                    v.object({
                      fault: v.object({
                        errors: v.optional(
                          v.array(
                            v.partial(
                              v.object({
                                description: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Specific details about the error that may assist the you in resolving the issue',
                                  ),
                                ),
                                errorCode: v.pipe(
                                  v.string(),
                                  v.description(
                                    'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
                                  ),
                                ),
                                fields: v.pipe(
                                  v.array(v.string()),
                                  v.description('An array of invalid query fields'),
                                ),
                              }),
                            ),
                          ),
                        ),
                        faultId: v.pipe(
                          v.string(),
                          v.description(
                            'A value that helps identify this response back to logs, so we can easily find this specific fault',
                          ),
                        ),
                        traceId: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                            ),
                          ),
                        ),
                      }),
                    }),
                  ),
                  v.description('A HTTP 4xx error response'),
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
                v.pipe(
                  v.partial(
                    v.object({
                      fault: v.object({
                        faultId: v.pipe(
                          v.string(),
                          v.description(
                            'A value that helps identify this response back to logs, so we can easily find this specific fault',
                          ),
                        ),
                        traceId: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                            ),
                          ),
                        ),
                      }),
                    }),
                  ),
                  v.description('Service Unavailable'),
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
    validator('param', v.object({ tenant: v.string() })),
    validator(
      'query',
      v.object({
        searchTerm: v.string(),
        latlong: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
          v.length(2),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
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
                v.pipe(
                  v.partial(
                    v.object({
                      fault: v.object({
                        faultId: v.pipe(
                          v.string(),
                          v.description(
                            'A value that helps identify this response back to logs, so we can easily find this specific fault',
                          ),
                        ),
                        traceId: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                            ),
                          ),
                        ),
                      }),
                    }),
                  ),
                  v.description('Service Unavailable'),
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
    validator('param', v.object({ tenant: v.string() })),
    validator(
      'query',
      v.object({
        searchTerm: v.string(),
        latlong: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
          v.length(2),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
