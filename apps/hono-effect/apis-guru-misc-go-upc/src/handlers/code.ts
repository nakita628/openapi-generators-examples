import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const codeHandler = new Hono().get(
  '/code/:code',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
