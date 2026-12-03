import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pathHandler = new Hono().get(
  '/:path',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ path: Schema.String.check(Schema.isPattern(/^(?!(api|feed)\/).*/)) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
