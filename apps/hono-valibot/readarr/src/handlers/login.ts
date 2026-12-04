import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const loginHandler = new Hono()
  .get('/login', (c) => { throw new Error('Not implemented') })
  .post(
    '/login',
    sValidator('query', v.partial(v.object({ returnUrl: v.string() }))),
    sValidator(
      'form',
      v.partial(v.object({ username: v.string(), password: v.string(), rememberMe: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
