import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const accountVerifyHandler = new Hono()
  .put(
    '/account-verify/send',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          user_phone: Schema.optionalKey(Schema.String),
        }).annotate({
          jsonSchemaExamples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account-verify/verify/:activation_token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ activation_token: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
