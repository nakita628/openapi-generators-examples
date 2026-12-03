import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const digestAuthHandler = new Hono()
  .get(
    '/digest-auth/:qop/:user/:passwd',
    sValidator('param', z.object({ qop: z.string(), user: z.string(), passwd: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm',
    sValidator(
      'param',
      z.object({
        qop: z.string(),
        user: z.string(),
        passwd: z.string(),
        algorithm: z.string().default('MD5'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm/:stale_after',
    sValidator(
      'param',
      z.object({
        qop: z.string(),
        user: z.string(),
        passwd: z.string(),
        algorithm: z.string().default('MD5'),
        stale_after: z.string().default('never'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
