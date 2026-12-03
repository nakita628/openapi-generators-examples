import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const cookiesHandler = new Hono()
  .get('/cookies', (c) => { throw new Error('Not implemented') })
  .get(
    '/cookies/delete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ freeform: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cookies/set',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ freeform: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cookies/set/:name/:value',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, value: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
