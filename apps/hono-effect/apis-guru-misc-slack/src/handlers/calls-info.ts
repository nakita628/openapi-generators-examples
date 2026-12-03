import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const callsInfoHandler = new Hono().get(
  '/calls.info',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
