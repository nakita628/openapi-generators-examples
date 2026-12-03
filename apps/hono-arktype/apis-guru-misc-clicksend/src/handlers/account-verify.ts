import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accountVerifyHandler = new Hono()
  .put(
    '/account-verify/send',
    sValidator('json', type({ 'country?': 'string', 'type?': 'string', 'user_phone?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account-verify/verify/:activation_token',
    sValidator('param', type({ activation_token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
