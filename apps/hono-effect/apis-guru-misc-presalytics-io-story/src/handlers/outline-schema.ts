import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const outlineSchemaHandler = new Hono().get(
  '/outline-schema/:schema_version/story-outline.json',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ schema_version: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
