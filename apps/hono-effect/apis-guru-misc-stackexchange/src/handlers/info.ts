import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const infoHandler = new Hono().get(
  '/info',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ site: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
