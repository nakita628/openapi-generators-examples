import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  success: Schema.optionalKey(
                    Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                  ),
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
    operationId: 'oauthClientsDelete',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the OAuth client.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
