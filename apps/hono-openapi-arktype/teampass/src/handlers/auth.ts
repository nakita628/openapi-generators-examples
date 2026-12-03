import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import {
  UnauthorizedResponse,
  MethodNotAllowedResponse,
  InternalErrorResponse,
  RateLimitedResponse,
} from '../components'

export const authHandler = new Hono().post(
  '/auth/logout',
  describeRoute({
    operationId: 'authLogout',
    summary: 'Revoke the current API session',
    description:
      "Flags the api_sessions row matching the token's jti as revoked — the JWT is then rejected on every endpoint until it expires. Legacy tokens without a session row invalidate the user's single legacy API session instead.",
    responses: {
      '200': {
        description: 'Session revoked',
        content: {
          'application/json': {
            schema: resolver(type({ 'error?': 'boolean', 'message?': 'string' })),
          },
        },
      },
      '401': UnauthorizedResponse,
      '405': MethodNotAllowedResponse,
      '429': RateLimitedResponse,
      '500': InternalErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
