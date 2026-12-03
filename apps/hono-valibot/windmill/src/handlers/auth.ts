import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LoginSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/login', sValidator('json', LoginSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/login/totp/setup',
    sValidator('json', v.object({ email: v.string(), password: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/login/totp/enable',
    sValidator('json', v.object({ email: v.string(), password: v.string(), code: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .get('/auth/is_smtp_configured', (c) => { throw new Error('Not implemented') })
  .get('/auth/is_password_login_disabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/request_password_reset',
    sValidator('json', v.object({ email: v.pipe(v.string(), v.email()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/login_link/:token',
    sValidator('param', v.object({ token: v.string() })),
    sValidator('query', v.partial(v.object({ rd: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset_password',
    sValidator('json', v.object({ token: v.string(), new_password: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
