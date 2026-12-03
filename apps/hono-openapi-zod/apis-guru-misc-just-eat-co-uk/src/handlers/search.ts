import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z
                  .object({
                    fault: z
                      .object({
                        errors: z
                          .array(
                            z.object({
                              description: z
                                .string()
                                .meta({
                                  description:
                                    'Specific details about the error that may assist the you in resolving the issue',
                                })
                                .exactOptional(),
                              errorCode: z
                                .string()
                                .meta({
                                  description:
                                    'A code that identifies the problem type. It will be supported by human-readable documentation that identifies how to resolve the error',
                                })
                                .exactOptional(),
                              fields: z
                                .array(z.string())
                                .meta({ description: 'An array of invalid query fields' })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        faultId: z
                          .string()
                          .meta({
                            description:
                              'A value that helps identify this response back to logs, so we can easily find this specific fault',
                          }),
                        traceId: z
                          .string()
                          .meta({
                            description:
                              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A HTTP 4xx error response' }),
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
                z
                  .object({
                    fault: z
                      .object({
                        faultId: z
                          .string()
                          .meta({
                            description:
                              'A value that helps identify this response back to logs, so we can easily find this specific fault',
                          }),
                        traceId: z
                          .string()
                          .meta({
                            description:
                              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Service Unavailable' }),
              ),
            },
          },
          description: 'Service Unavailable',
        },
      },
      summary: 'Get auto-completed search terms',
      tags: ['Search', 'publicly-accessible'],
    }),
    validator('param', z.object({ tenant: z.string() })),
    validator(
      'query',
      z.object({
        searchTerm: z.string(),
        latlong: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
            )
            .length(2),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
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
                z
                  .object({
                    fault: z
                      .object({
                        faultId: z
                          .string()
                          .meta({
                            description:
                              'A value that helps identify this response back to logs, so we can easily find this specific fault',
                          }),
                        traceId: z
                          .string()
                          .meta({
                            description:
                              'A value that helps identify the trace back to logs, so that we can easily find what was happening on our system when the fault was generated',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Service Unavailable' }),
              ),
            },
          },
          description: 'Service Unavailable',
        },
      },
      summary: 'Search restaurants',
      tags: ['Search', 'publicly-accessible'],
    }),
    validator('param', z.object({ tenant: z.string() })),
    validator(
      'query',
      z.object({
        searchTerm: z.string(),
        latlong: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
            )
            .length(2),
        ),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
