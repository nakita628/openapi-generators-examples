import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { TokenSchema, TokenErrorSchema, TokenRequestSchema } from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  describeRoute({
    description:
      'MotaWord API is using OAuth2 procedures when authenticating or authorizing your API call.\n',
    operationId: 'getAccessToken',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenSchema)) },
        },
        description: 'Authentication response',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TokenErrorSchema)) },
        },
        description:
          'Authentication error - for vendor auth, it will also fail if their account is not approved yet. In that case, the error response will include "account_status" key.',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Retrieve an access token',
    tags: ['Auth'],
  }),
  validator('json', Schema.toStandardSchemaV1(TokenRequestSchema)),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        grant_type: Schema.String.annotate({
          description:
            "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
        }),
        password: Schema.optionalKey(
          Schema.String.annotate({
            description: 'MW Account password (to be used in password grant type)',
          }),
        ),
        refresh_token: Schema.optionalKey(
          Schema.String.annotate({ description: 'Refresh token value for refresh token flow.' }),
        ),
        scope: Schema.String.annotate({
          description: "Authorization scope. Use 'privileged' for private endpoints.",
        }),
        user_id: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ description: 'Value for user_id grant type flow.' }),
        ),
        username: Schema.optionalKey(
          Schema.String.annotate({
            description: 'MW Account email (to be used in password grant type)',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
