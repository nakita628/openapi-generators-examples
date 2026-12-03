import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getPadIdHandler = new Hono()
  .get(
    '/getPadID',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ roID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getPadID',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ roID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
