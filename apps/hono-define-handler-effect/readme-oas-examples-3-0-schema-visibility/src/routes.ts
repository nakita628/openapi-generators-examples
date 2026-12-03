import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const postHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      propWithReadOnly: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
      propWithWriteOnly: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      propWithReadOnly: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
      propWithWriteOnly: Schema.optionalKey(Schema.String.annotate({ writeOnly: true })),
    }),
  ),
})
