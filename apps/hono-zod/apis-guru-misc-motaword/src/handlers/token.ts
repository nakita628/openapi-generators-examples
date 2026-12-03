import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TokenRequestSchema } from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  sValidator('json', TokenRequestSchema),
  sValidator(
    'form',
    z.object({
      grant_type: z
        .string()
        .meta({
          description:
            "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
        }),
      password: z
        .string()
        .meta({ description: 'MW Account password (to be used in password grant type)' })
        .exactOptional(),
      refresh_token: z
        .string()
        .meta({ description: 'Refresh token value for refresh token flow.' })
        .exactOptional(),
      scope: z
        .string()
        .meta({ description: "Authorization scope. Use 'privileged' for private endpoints." }),
      user_id: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'Value for user_id grant type flow.' })
        .exactOptional(),
      username: z
        .string()
        .meta({ description: 'MW Account email (to be used in password grant type)' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
