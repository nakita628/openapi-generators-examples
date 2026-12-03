import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const cancelbabelHandler = new Hono().get(
  '/cancelbabel/:boxId',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ boxId: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
