import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authenticationHandler = new Hono()
  .put('/authentication/appkey', sValidator('query', type({ app_key: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/authentication/appkey',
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
    '/authentication/appkey',
    sValidator('query', type({ app_key: 'string', 'comments?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authentication/authkey',
    sValidator(
      'query',
      type({
        username: 'string',
        password: 'string',
        'otp?': 'string',
        'deviceName?': 'string',
        'identifierForVendor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/authentication/authkey', sValidator('query', type({ auth_key: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/authentication/authkey',
    sValidator('query', type({ username: 'string', password: 'string', 'otp?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authentication/authkey',
    sValidator('query', type({ auth_key: 'string', 'comments?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/authentication/verifyotp', sValidator('query', type({ otp: 'string' })), (c) => { throw new Error('Not implemented') })
