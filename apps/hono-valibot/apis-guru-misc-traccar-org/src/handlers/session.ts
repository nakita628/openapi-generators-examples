import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sessionHandler = new Hono()
  .get('/session', sValidator('query', v.partial(v.object({ token: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post(
    '/session',
    sValidator('form', v.object({ email: v.string(), password: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/session', (c) => { throw new Error('Not implemented') })
