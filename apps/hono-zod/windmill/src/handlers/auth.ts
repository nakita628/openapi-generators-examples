import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LoginSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/login', sValidator('json', LoginSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/login/totp/setup',
    sValidator('json', z.object({ email: z.string(), password: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/login/totp/enable',
    sValidator('json', z.object({ email: z.string(), password: z.string(), code: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .get('/auth/is_smtp_configured', (c) => { throw new Error('Not implemented') })
  .get('/auth/is_password_login_disabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/request_password_reset',
    sValidator('json', z.object({ email: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/login_link/:token',
    sValidator('param', z.object({ token: z.string() })),
    sValidator('query', z.object({ rd: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset_password',
    sValidator('json', z.object({ token: z.string(), new_password: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
