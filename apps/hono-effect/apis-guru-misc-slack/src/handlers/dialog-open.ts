import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dialogOpenHandler = new Hono().get(
  '/dialog.open',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ dialog: Schema.String, trigger_id: Schema.String })),
  ),
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
