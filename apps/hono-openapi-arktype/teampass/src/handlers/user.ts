import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  UserSchema,
  ForbiddenResponse,
  MethodNotAllowedResponse,
  InternalErrorResponse,
  RateLimitedResponse,
} from '../components'

export const userHandler = new Hono().get(
  '/user/list',
  describeRoute({
    operationId: 'userList',
    summary: 'List users (admin only)',
    responses: {
      '200': {
        description: 'User list (sensitive columns are never returned)',
        content: { 'application/json': { schema: resolver(type(UserSchema).array()) } },
      },
      '403': ForbiddenResponse,
      '405': MethodNotAllowedResponse,
      '429': RateLimitedResponse,
      '500': InternalErrorResponse,
    },
  }),
  validator(
    'query',
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
