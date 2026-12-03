import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GoTrueSecuritySchema } from '../components'

export const otpHandler = new Hono().post(
  '/otp',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
        ),
        phone: Schema.optionalKey(Schema.String),
        channel: Schema.optionalKey(Schema.Literals(['sms', 'whatsapp'])),
        create_user: Schema.optionalKey(Schema.Boolean),
        data: Schema.optionalKey(Schema.Struct({})),
        code_challenge_method: Schema.optionalKey(Schema.Literals(['s256', 'plain'])),
        code_challenge: Schema.optionalKey(Schema.String),
        gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
