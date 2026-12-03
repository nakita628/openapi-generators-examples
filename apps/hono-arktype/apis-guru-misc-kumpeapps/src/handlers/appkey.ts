import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const appkeyHandler = new Hono()
  .put('/appkey', sValidator('query', type({ app_key: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/appkey',
    sValidator(
      'query',
      type({
        username: 'string',
        password: 'string',
        supportsYubikey: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/appkey',
    sValidator('query', type({ app_key: 'string', 'comments?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
