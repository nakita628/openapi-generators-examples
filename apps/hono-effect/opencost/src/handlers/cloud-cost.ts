import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const cloudCostHandler = new Hono().get(
  '/cloudCost',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ window: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
