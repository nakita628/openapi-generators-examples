import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(z.array(UserSchema)) } },
      },
      '403': ForbiddenResponse,
      '405': MethodNotAllowedResponse,
      '429': RateLimitedResponse,
      '500': InternalErrorResponse,
    },
  }),
  validator(
    'query',
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(500),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
