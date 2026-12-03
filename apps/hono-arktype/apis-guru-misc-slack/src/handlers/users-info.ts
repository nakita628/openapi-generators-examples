import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usersInfoHandler = new Hono().get(
  '/users.info',
  sValidator(
    'query',
    type({
      token: 'string',
      'include_locale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'user?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
