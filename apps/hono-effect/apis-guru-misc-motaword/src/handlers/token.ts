import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TokenRequestSchema } from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  sValidator('json', Schema.toStandardSchemaV1(TokenRequestSchema)),
  sValidator(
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
