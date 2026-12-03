import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const addressHandler = new Hono().get(
  '/:address',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
