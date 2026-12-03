import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LoginSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/login', sValidator('json', Schema.toStandardSchemaV1(LoginSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/login/totp/setup',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String, password: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/login/totp/enable',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ email: Schema.String, password: Schema.String, code: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .get('/auth/is_smtp_configured', (c) => { throw new Error('Not implemented') })
  .get('/auth/is_password_login_disabled', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/request_password_reset',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/login_link/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ rd: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset_password',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String, new_password: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
