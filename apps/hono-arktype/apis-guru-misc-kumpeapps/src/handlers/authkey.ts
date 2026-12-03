import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const authkeyHandler = new Hono()
  .get(
    '/authkey',
    sValidator('query', type({ username: 'string', password: 'string', 'otp?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/authkey', sValidator('query', type({ auth_key: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/authkey',
    sValidator('query', type({ username: 'string', password: 'string', 'otp?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authkey',
    sValidator('query', type({ auth_key: 'string', 'comments?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
