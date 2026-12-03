import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const langHandler = new Hono().get(
  '/lang/:lang',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ lang: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
