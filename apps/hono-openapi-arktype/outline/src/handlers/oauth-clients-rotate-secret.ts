import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OAuthClientSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const oauthClientsRotateSecretHandler = new Hono().post(
  '/oauthClients.rotate_secret',
  describeRoute({
    tags: ['OAuthClients'],
    summary: 'Rotate the secret for an OAuth client',
    description:
      'Generate a new client secret for an OAuth client. The old secret will be invalidated immediately, so ensure your application is updated to use the new secret.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': OAuthClientSchema, 'policies?': type(PolicySchema).array() }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'oauthClientsRotateSecret',
  }),
  validator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the OAuth client.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
