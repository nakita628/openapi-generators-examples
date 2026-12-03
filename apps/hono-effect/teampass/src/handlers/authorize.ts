import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const authorizeHandler = new Hono().post(
  '/authorize',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ login: Schema.String, password: Schema.String, apikey: Schema.String }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({ login: Schema.String, password: Schema.String, apikey: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
