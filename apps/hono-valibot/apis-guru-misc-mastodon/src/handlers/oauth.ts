import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    sValidator(
      'query',
      v.object({
        response_type: v.string(),
        client_id: v.string(),
        redirect_uri: v.string(),
        scope: v.optional(v.string()),
        force_login: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth/revoke', (c) => { throw new Error('Not implemented') })
  .post('/oauth/token', (c) => { throw new Error('Not implemented') })
