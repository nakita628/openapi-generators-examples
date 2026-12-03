import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/apps/oauth2/authorize',
    sValidator(
      'query',
      z.object({
        client_id: z.string(),
        state: z.string(),
        response_type: z.string(),
        redirect_uri: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/oauth2/api/v1/token',
    sValidator(
      'json',
      z.object({
        grant_type: z
          .enum(['authorization_code', 'refresh_token'])
          .meta({ description: 'Token type that should be granted' }),
        code: z.string().nullable().meta({ description: 'Code of the flow' }).exactOptional(),
        refresh_token: z.string().nullable().meta({ description: 'Refresh token' }).exactOptional(),
        client_id: z.string().nullable().meta({ description: 'Client ID' }).exactOptional(),
        client_secret: z.string().nullable().meta({ description: 'Client secret' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
