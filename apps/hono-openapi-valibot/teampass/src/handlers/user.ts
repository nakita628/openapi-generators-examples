import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(v.array(UserSchema)) } },
      },
      '403': ForbiddenResponse,
      '405': MethodNotAllowedResponse,
      '429': RateLimitedResponse,
      '500': InternalErrorResponse,
    },
  }),
  validator(
    'query',
    v.partial(
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
