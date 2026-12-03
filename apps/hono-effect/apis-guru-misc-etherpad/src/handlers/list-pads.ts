import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const listPadsHandler = new Hono()
  .get(
    '/listPads',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listPads',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
