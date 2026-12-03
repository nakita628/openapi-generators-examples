import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const filesHandler = new Hono().put(
  '/files/:filename',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
