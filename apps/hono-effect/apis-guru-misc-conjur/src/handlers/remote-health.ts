import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const remoteHealthHandler = new Hono().get(
  '/remote_health/:remote',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ remote: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
