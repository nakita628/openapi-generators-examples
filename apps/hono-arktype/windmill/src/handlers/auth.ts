import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { LoginSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/login', sValidator('json', LoginSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/login/totp/setup',
    sValidator('json', type({ email: 'string', password: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/login/totp/enable',
    sValidator('json', type({ email: 'string', password: 'string', code: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .get('/auth/is_smtp_configured', (c) => { throw new Error('Not implemented') })
  .get('/auth/is_password_login_disabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/request_password_reset',
    sValidator('json', type({ email: 'string.email' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/login_link/:token',
    sValidator('param', type({ token: 'string' })),
    sValidator('query', type({ 'rd?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset_password',
    sValidator('json', type({ token: 'string', new_password: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
