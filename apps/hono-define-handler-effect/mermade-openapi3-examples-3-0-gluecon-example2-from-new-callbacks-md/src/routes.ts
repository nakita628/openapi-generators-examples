import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const postHooksHandler = defineHandler({})

export const deleteHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})
