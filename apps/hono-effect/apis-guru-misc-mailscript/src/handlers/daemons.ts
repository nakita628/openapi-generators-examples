import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const daemonsHandler = new Hono().get(
  '/daemons/:daemon/token',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ daemon: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
