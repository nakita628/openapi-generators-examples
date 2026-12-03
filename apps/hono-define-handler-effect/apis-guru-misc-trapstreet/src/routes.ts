import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getAddressHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      trap: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})
