import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const statsHandler = new Hono()
  .get(
    '/stats/app',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/db',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
