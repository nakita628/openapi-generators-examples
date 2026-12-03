import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const batchHandler = new Hono().post(
  '/batch',
  describeRoute({
    operationId: 'batch',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                responses: type(
                  type({
                    'body?': type({ '[string]': 'unknown' }),
                    'headers?': type({ '[string]': 'unknown' }),
                    path: 'string',
                    status: 'number.integer',
                  }),
                ).array(),
              }),
            ),
          },
        },
        description: 'Return a list of operation responses.',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                code: 'number.integer',
                'details?': 'unknown',
                errno: 'number.integer',
                error: 'string',
                'info?': 'string',
                'message?': 'string',
              }),
            ),
          },
        },
        description: 'The request was badly formatted.',
      },
      default: {
        content: {
          'application/json': {
            schema: resolver(
              type({
                code: 'number.integer',
                'details?': 'unknown',
                errno: 'number.integer',
                error: 'string',
                'info?': 'string',
                'message?': 'string',
              }),
            ),
          },
        },
        description: 'an unknown error occurred.',
      },
    },
    security: [],
    tags: ['Batch'],
  }),
  validator(
    'json',
    type({
      'defaults?': type({
        'body?': type({ '[string]': 'unknown' }),
        'headers?': type({ '[string]': 'unknown' }),
        'method?': "'GET' | 'HEAD' | 'DELETE' | 'TRACE' | 'POST' | 'PUT' | 'PATCH'",
        'path?': type('string').and(/^\//),
      }),
      requests: type(
        type({
          'body?': type({ '[string]': 'unknown' }),
          'headers?': type({ '[string]': 'unknown' }),
          'method?': "'GET' | 'HEAD' | 'DELETE' | 'TRACE' | 'POST' | 'PUT' | 'PATCH'",
          path: type('string').and(/^\//),
        }),
      ).array(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
