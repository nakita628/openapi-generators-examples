import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getNamesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})
