import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { AuthSchema, LegacyErrorSchema } from '../components'

export const tokensHandler = new Hono().delete(
  '/tokens',
  describeRoute({
    description:
      'This method enables an app to notify the API that it is done with a token and that the token can be discarded.',
    operationId: 'delete_token',
    responses: {
      '204': {
        content: {
          'application/vnd.vimeo.auth+json': {
            schema: resolver(Schema.toStandardSchemaV1(AuthSchema)),
          },
        },
        description: 'The token was revoked.',
      },
      '400': {
        content: {
          'application/vnd.vimeo.auth+json': {
            schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
          },
        },
        description: "You can't revoke access for an OAuth 1 token.",
      },
    },
    summary: 'Revoke the current access token',
    tags: ['Authentication Extras\\Essentials'],
  }),
  (c) => { throw new Error('Not implemented') },
)
