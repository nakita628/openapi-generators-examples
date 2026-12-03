import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const putFilesFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })),
})
