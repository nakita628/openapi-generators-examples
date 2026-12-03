import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const applicationsHandler = new Hono().get(
  '/applications/:key/compliance',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
