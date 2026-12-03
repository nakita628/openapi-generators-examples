import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const oauthAuthenticationsDeleteHandler = new Hono().post(
  '/oauthAuthentications.delete',
  describeRoute({
    tags: ['OAuthAuthentications'],
    summary: 'Delete an OAuth authentiation',
    description:
      "Revoke an OAuth authentication, removing the third-party application's access to the user's account.",
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'oauthAuthenticationsDelete',
  }),
  validator('json', type({ oauthClientId: 'string.uuid', 'scope?': 'string[]' })),
  (c) => { throw new Error('Not implemented') },
)
