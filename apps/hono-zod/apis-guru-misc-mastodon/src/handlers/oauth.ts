import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    sValidator(
      'query',
      z.object({
        response_type: z.string(),
        client_id: z.string(),
        redirect_uri: z.string(),
        scope: z.string().exactOptional(),
        force_login: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth/revoke', (c) => { throw new Error('Not implemented') })
  .post('/oauth/token', (c) => { throw new Error('Not implemented') })
