import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const openapiHandler = new Hono().get(
  '/openapi/:version/_openapi',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
