import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const belegeHandler = new Hono().get(
  '/belege/:belegUuid',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ belegUuid: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
