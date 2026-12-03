import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const viewsOpenHandler = new Hono().get(
  '/views.open',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ trigger_id: Schema.String, view: Schema.String })),
  ),
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
