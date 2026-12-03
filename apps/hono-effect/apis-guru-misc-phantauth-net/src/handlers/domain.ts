import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const domainHandler = new Hono().get(
  '/domain/:domainname',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainname: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
