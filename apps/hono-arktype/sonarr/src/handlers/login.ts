import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const loginHandler = new Hono()
  .get(
    '/login/sso',
    sValidator(
      'query',
      type({
        'returnUrl?': 'string',
        'rememberMe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/login', (c) => { throw new Error('Not implemented') })
  .post(
    '/login',
    sValidator('query', type({ 'returnUrl?': 'string' })),
    sValidator(
      'form',
      type({
        'username?': 'string',
        'password?': 'string',
        'rememberMe?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
