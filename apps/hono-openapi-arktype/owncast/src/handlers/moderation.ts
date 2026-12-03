import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ModerationUserDetailsSchema,
  _401Response,
  _404Response,
  DefaultResponse,
} from '../components'

export const moderationHandler = new Hono().get(
  '/moderation/chat/user/:userId',
  describeRoute({
    summary: "Get a user's details",
    operationId: 'GetUserDetails',
    tags: ['Chat'],
    responses: {
      '200': {
        description: 'User information',
        content: { 'application/json': { schema: resolver(ModerationUserDetailsSchema) } },
      },
      '401': _401Response,
      '404': _404Response,
      default: DefaultResponse,
    },
  }),
  validator('param', type({ userId: 'string' })),
  validator('query', type({ accessToken: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
