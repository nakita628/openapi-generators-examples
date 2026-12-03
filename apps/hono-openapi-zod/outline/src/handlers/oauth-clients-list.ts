import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PaginationSchema,
  OAuthClientSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const oauthClientsListHandler = new Hono().post(
  '/oauthClients.list',
  describeRoute({
    tags: ['OAuthClients'],
    summary: 'List accessible OAuth clients',
    description:
      'List all OAuth clients that the authenticated user has access to. This includes both clients created by the user and published clients available to the workspace.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                data: z.array(OAuthClientSchema).exactOptional(),
                policies: z.array(PolicySchema).exactOptional(),
                pagination: PaginationSchema.exactOptional(),
              }),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'oauthClientsList',
  }),
  validator('json', PaginationSchema),
  (c) => { throw new Error('Not implemented') },
)
