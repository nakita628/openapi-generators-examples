import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/verification/result',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tran_id: Schema.String,
          key: Schema.String,
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          otp: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/verification/send',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country_code: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          tel: Schema.String,
          key: Schema.String,
          mesg: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
