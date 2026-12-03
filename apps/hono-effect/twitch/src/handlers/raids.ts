import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const raidsHandler = new Hono()
  .post(
    '/raids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_broadcaster_id: Schema.optionalKey(Schema.String),
          to_broadcaster_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/raids',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
