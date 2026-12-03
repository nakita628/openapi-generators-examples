import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthAccessHandler = new Hono().get(
  '/oauth.access',
  sValidator(
    'query',
    v.partial(
      v.object({
        client_id: v.string(),
        client_secret: v.string(),
        code: v.string(),
        redirect_uri: v.string(),
        single_channel: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
