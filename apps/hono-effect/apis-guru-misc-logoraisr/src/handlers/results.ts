import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const resultsHandler = new Hono().get(
  '/results/:result_file_id/',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ result_file_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
