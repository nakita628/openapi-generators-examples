import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getApiV1CloudPluginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ input: Schema.String })),
})

export const getApiV1LlmApiHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ input: Schema.String })),
})
