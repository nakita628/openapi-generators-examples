import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const passwordForgottenHandler = new Hono()
  .get('/password_forgotten', (c) => { throw new Error('Not implemented') })
  .post(
    '/password_forgotten',
    sValidator('query', v.partial(v.object({ login: v.string(), drop_tokens: v.string() }))),
    sValidator('header', v.partial(v.object({ testerpass: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/password_forgotten/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/password_forgotten/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('query', v.partial(v.object({ pass: v.string(), pass2: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
