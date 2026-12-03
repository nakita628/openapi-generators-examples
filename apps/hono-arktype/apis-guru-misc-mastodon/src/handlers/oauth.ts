import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    sValidator(
      'query',
      type({
        response_type: 'string',
        client_id: 'string',
        redirect_uri: 'string',
        'scope?': 'string',
        'force_login?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/oauth/revoke', (c) => { throw new Error('Not implemented') })
  .post('/oauth/token', (c) => { throw new Error('Not implemented') })
