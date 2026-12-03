import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { UnauthorizedResponse, UnauthenticatedResponse, RateLimitedResponse } from '../components'

export const oauthClientsDeleteHandler = new Hono().post(
  '/oauthClients.delete',
  describeRoute({
    tags: ['OAuthClients'],
    summary: 'Delete an OAuth client',
    description:
      'Permanently delete an OAuth client and revoke all associated access tokens. This action cannot be undone.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                success: z
                  .boolean()
                  .meta({ examples: [true] })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'oauthClientsDelete',
  }),
  validator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the OAuth client.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
