import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const deleteGroupHandler = new Hono()
  .get(
    '/deleteGroup',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deleteGroup',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ groupID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
