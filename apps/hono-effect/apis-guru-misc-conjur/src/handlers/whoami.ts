import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const whoamiHandler = new Hono().get(
  '/whoami',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-request-id': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
