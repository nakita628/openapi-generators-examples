import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const passwordForgottenHandler = new Hono()
  .get('/password_forgotten', (c) => { throw new Error('Not implemented') })
  .post(
    '/password_forgotten',
    sValidator(
      'query',
      z.object({ login: z.string().exactOptional(), drop_tokens: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ testerpass: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/password_forgotten/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/password_forgotten/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator(
      'query',
      z.object({ pass: z.string().exactOptional(), pass2: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
