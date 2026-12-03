import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(Schema.Array(OAuthClientSchema)),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
                  pagination: Schema.optionalKey(PaginationSchema),
                }),
              ),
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
  validator('json', Schema.toStandardSchemaV1(PaginationSchema)),
  (c) => { throw new Error('Not implemented') },
)
