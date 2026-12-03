import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TokenRequestSchema } from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  tbValidator('json', TokenRequestSchema),
  tbValidator(
    'form',
    Type.Object({
      grant_type: Type.String({
        description:
          "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
      }),
      password: Type.Optional(
        Type.String({ description: 'MW Account password (to be used in password grant type)' }),
      ),
      refresh_token: Type.Optional(
        Type.String({ description: 'Refresh token value for refresh token flow.' }),
      ),
      scope: Type.String({
        description: "Authorization scope. Use 'privileged' for private endpoints.",
      }),
      user_id: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      username: Type.Optional(
        Type.String({ description: 'MW Account email (to be used in password grant type)' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
