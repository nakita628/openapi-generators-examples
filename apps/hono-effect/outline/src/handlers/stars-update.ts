import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const starsUpdateHandler = new Hono().post(
  '/stars.update',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ id: Schema.String.check(Schema.isUUID()), index: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
