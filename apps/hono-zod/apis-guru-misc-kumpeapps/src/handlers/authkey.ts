import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authkeyHandler = new Hono()
  .get(
    '/authkey',
    sValidator(
      'query',
      z.object({ username: z.string(), password: z.string(), otp: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/authkey', sValidator('query', z.object({ auth_key: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/authkey',
    sValidator(
      'query',
      z.object({ username: z.string(), password: z.string(), otp: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authkey',
    sValidator('query', z.object({ auth_key: z.string(), comments: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
