import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const contentHandler = new Hono().get(
  '/content/:path',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ path: Schema.String.check(Schema.isPattern(/^(?!\/*api\/).*/)) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
