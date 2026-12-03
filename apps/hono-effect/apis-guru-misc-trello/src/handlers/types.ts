import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const typesHandler = new Hono().get(
  '/types/:id',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, token: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
