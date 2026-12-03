import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'oauthAuthenticationsDelete',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        oauthClientId: Schema.String.check(Schema.isUUID()),
        scope: Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
