import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const postOpinionsHandler = defineHandler({ json: Schema.toStandardSchemaV1(Schema.String) })
