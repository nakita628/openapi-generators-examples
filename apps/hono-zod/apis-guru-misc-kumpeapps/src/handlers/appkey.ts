import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const appkeyHandler = new Hono()
  .put('/appkey', sValidator('query', z.object({ app_key: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/appkey',
    sValidator(
      'query',
      z.object({ username: z.string(), password: z.string(), supportsYubikey: z.stringbool() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/appkey',
    sValidator('query', z.object({ app_key: z.string(), comments: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
