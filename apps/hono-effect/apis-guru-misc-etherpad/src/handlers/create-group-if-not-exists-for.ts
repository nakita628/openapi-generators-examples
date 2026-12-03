import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const createGroupIfNotExistsForHandler = new Hono()
  .get(
    '/createGroupIfNotExistsFor',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ groupMapper: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createGroupIfNotExistsFor',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ groupMapper: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
