import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const resolveHandler = new Hono().get(
  '/resolve',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
