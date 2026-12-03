import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const atomicHandler = new Hono().get(
  '/atomic',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ fen: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
