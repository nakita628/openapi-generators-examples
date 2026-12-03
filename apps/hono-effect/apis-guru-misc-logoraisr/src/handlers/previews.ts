import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const previewsHandler = new Hono().get(
  '/previews/:file_id/',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
