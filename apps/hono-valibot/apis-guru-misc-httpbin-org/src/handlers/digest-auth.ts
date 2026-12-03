import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const digestAuthHandler = new Hono()
  .get(
    '/digest-auth/:qop/:user/:passwd',
    sValidator('param', v.object({ qop: v.string(), user: v.string(), passwd: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm',
    sValidator(
      'param',
      v.object({
        qop: v.string(),
        user: v.string(),
        passwd: v.string(),
        algorithm: v.optional(v.string(), 'MD5'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm/:stale_after',
    sValidator(
      'param',
      v.object({
        qop: v.string(),
        user: v.string(),
        passwd: v.string(),
        algorithm: v.optional(v.string(), 'MD5'),
        stale_after: v.optional(v.string(), 'never'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
