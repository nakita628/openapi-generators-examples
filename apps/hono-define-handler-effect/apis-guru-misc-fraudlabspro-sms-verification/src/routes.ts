import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getV1VerificationResultHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tran_id: Schema.String,
      key: Schema.String,
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
      otp: Schema.String,
    }),
  ),
})

export const postV1VerificationSendHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      country_code: Schema.optionalKey(Schema.String),
      format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
      tel: Schema.String,
      key: Schema.String,
      mesg: Schema.optionalKey(Schema.String),
    }),
  ),
})
