import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthAccessHandler = new Hono().get(
  '/oauth.access',
  sValidator(
    'query',
    type({
      'client_id?': 'string',
      'client_secret?': 'string',
      'code?': 'string',
      'redirect_uri?': 'string',
      'single_channel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
