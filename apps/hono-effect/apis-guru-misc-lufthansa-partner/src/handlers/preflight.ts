import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const preflightHandler = new Hono().put(
  '/preflight/autocheckin/:ticketnumber',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ticketnumber: Schema.String }))),
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ emailAddress: Schema.String }))),
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
