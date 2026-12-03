import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ApiKeySecurityScheme = { in: 'header', name: 'apiKey', type: 'apiKey' }

export const getApiV1ScansHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      per_page: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiV1ScansIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getApiV1ScansIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, file_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ per_page: Schema.optionalKey(Schema.String) })),
})
