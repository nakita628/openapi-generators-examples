import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthHandler = new Hono().post(
  '/oauth/token',
  sValidator(
    'form',
    z.object({
      client_id: z
        .string()
        .default('anonymous')
        .meta({ description: 'The type of client used for the OAuth token' })
        .exactOptional(),
      grant_type: z
        .string()
        .default('password')
        .meta({ description: 'OAuth Grant type for token' })
        .exactOptional(),
      password: z.string().meta({ description: 'Password for corresponding user' }).exactOptional(),
      username: z.string().meta({ description: 'User to assign OAuth token to' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
