import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LoginSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/login', tbValidator('json', LoginSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/login/totp/setup',
    tbValidator('json', Type.Object({ email: Type.String(), password: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/login/totp/enable',
    tbValidator(
      'json',
      Type.Object({ email: Type.String(), password: Type.String(), code: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .get('/auth/is_smtp_configured', (c) => { throw new Error('Not implemented') })
  .get('/auth/is_password_login_disabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/request_password_reset',
    tbValidator('json', Type.Object({ email: Type.String({ format: 'email' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/login_link/:token',
    tbValidator('param', Type.Object({ token: Type.String() })),
    tbValidator('query', Type.Object({ rd: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset_password',
    tbValidator('json', Type.Object({ token: Type.String(), new_password: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
