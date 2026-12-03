import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const responseHeadersHandler = new Hono()
  .get(
    '/response-headers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ freeform: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/response-headers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ freeform: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
