import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const authHandler = new Hono().post(
  '/auth',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ client_id: Schema.String, client_secret: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
