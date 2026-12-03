import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const listSessionsOfGroupHandler = new Hono()
  .get(
    '/listSessionsOfGroup',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listSessionsOfGroup',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
