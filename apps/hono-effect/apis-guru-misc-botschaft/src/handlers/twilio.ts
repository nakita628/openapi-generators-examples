import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TwilioMessageRequestSchema } from '../components'

export const twilioHandler = new Hono()
  .get(
    '/twilio',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to: Schema.String,
          message: Schema.optionalKey(Schema.String),
          base64_message: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/twilio',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TwilioMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
