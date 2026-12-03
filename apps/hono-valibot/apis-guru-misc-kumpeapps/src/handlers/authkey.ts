import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const authkeyHandler = new Hono()
  .get(
    '/authkey',
    sValidator(
      'query',
      v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/authkey', sValidator('query', v.object({ auth_key: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/authkey',
    sValidator(
      'query',
      v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authkey',
    sValidator('query', v.object({ auth_key: v.string(), comments: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
