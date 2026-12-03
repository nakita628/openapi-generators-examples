import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const idHandler = new Hono().get(
  '/:id/name',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
