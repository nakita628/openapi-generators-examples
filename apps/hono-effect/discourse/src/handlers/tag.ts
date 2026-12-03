import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const tagHandler = new Hono().get(
  '/tag/:name.json',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
