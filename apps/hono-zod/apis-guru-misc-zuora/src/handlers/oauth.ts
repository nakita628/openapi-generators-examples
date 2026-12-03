import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthHandler = new Hono().post(
  '/oauth/token',
  sValidator('header', z.object({ 'zuora-track-id': z.string().max(64).exactOptional() })),
  sValidator(
    'form',
    z.object({
      client_id: z
        .string()
        .length(36)
        .meta({ description: 'The Client ID of the OAuth client.\n' }),
      client_secret: z
        .string()
        .max(42)
        .meta({
          description: 'The Client Secret that was displayed when the OAuth client was created.\n',
        }),
      grant_type: z
        .literal('client_credentials')
        .meta({
          description:
            'The OAuth grant type that will be used to generate the token. The value of this parameter must be `client_credentials`.\n',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
