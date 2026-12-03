import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pluginsHandler = new Hono().get(
  '/plugins/:slug',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
