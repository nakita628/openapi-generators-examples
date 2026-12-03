import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const viewsHandler = new Hono()
  .get(
    '/views/:view_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ view_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/views/:view_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ view_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
