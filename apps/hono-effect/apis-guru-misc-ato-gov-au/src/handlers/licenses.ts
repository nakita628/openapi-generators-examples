import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const licensesHandler = new Hono().get(
  '/licenses',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ apikey: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
