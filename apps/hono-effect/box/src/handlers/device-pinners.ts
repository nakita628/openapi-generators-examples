import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const devicePinnersHandler = new Hono()
  .get(
    '/device_pinners/:device_pinner_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ device_pinner_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device_pinners/:device_pinner_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ device_pinner_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
