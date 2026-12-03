import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/apps/oauth2/authorize',
    sValidator(
      'query',
      v.object({
        client_id: v.string(),
        state: v.string(),
        response_type: v.string(),
        redirect_uri: v.optional(v.string(), ''),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/oauth2/api/v1/token',
    sValidator(
      'json',
      v.object({
        grant_type: v.pipe(
          v.picklist(['authorization_code', 'refresh_token']),
          v.description('Token type that should be granted'),
        ),
        code: v.optional(v.pipe(v.nullable(v.string()), v.description('Code of the flow'))),
        refresh_token: v.optional(v.pipe(v.nullable(v.string()), v.description('Refresh token'))),
        client_id: v.optional(v.pipe(v.nullable(v.string()), v.description('Client ID'))),
        client_secret: v.optional(v.pipe(v.nullable(v.string()), v.description('Client secret'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
