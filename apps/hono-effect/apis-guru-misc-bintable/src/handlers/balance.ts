import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const balanceHandler = new Hono().get(
  '/balance',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
