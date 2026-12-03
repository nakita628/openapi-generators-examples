import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const digestAuthHandler = new Hono()
  .get(
    '/digest-auth/:qop/:user/:passwd',
    sValidator('param', type({ qop: 'string', user: 'string', passwd: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm',
    sValidator(
      'param',
      type({ qop: 'string', user: 'string', passwd: 'string', algorithm: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm/:stale_after',
    sValidator(
      'param',
      type({
        qop: 'string',
        user: 'string',
        passwd: 'string',
        algorithm: 'string',
        stale_after: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
