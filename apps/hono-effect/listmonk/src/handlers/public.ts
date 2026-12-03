import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const publicHandler = new Hono()
  .get('/public/lists', (c) => { throw new Error('Not implemented') })
  .post(
    '/public/subscription',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          list_uuids: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
