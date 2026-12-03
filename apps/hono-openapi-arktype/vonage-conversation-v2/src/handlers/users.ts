import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { UserListSchema } from '../components'

export const usersHandler = new Hono().get(
  '/users',
  describeRoute({
    operationId: 'get-users',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                '_embedded?': type({
                  'data?': type({
                    'users?': type(UserListSchema)
                      .array()
                      .describe('List of users matching the provided filter'),
                  }),
                }),
                '_links?': type({
                  'first?': type({ 'href?': 'string' }),
                  'next?': type({ 'href?': 'string' }),
                  'prev?': type({ 'href?': 'string' }),
                  'self?': type({ 'href?': 'string' }),
                }),
                'cursor?': type('string').describe('Current cursor'),
                'page_size?': type('number.integer').describe(
                  'The number of results returned on this page',
                ),
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'List Users',
  }),
  validator(
    'query',
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'order?': "'asc' | 'desc'",
      'cursor?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
