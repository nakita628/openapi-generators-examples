import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const swaggerDocHandler = new Hono().get(
  '/swagger_doc/:name.json',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
