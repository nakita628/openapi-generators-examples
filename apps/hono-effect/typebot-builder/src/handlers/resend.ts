import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const resendHandler = new Hono().post(
  '/resend/webhook',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'svix-id': Schema.String,
        'svix-timestamp': Schema.String,
        'svix-signature': Schema.String,
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
  (c) => { throw new Error('Not implemented') },
)
