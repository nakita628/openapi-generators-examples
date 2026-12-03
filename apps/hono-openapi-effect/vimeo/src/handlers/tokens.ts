import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { AuthSchema, LegacyErrorSchema } from '../components'

export const tokensHandler = new Hono().delete(
  '/tokens',
  describeRoute({
    summary: 'Revoke the current access token',
    description:
      'This method enables an app to notify the API that it is done with a token and that the token can be discarded.',
    operationId: 'delete_token',
    tags: ['Authentication Extras\\Essentials'],
    responses: {
      '204': {
        description: 'The token was revoked.',
        content: {
          'application/vnd.vimeo.auth+json': {
            schema: resolver(Schema.toStandardSchemaV1(AuthSchema)),
          },
        },
      },
      '400': {
        description: "You can't revoke access for an OAuth 1 token.",
        content: {
          'application/vnd.vimeo.auth+json': {
            schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
