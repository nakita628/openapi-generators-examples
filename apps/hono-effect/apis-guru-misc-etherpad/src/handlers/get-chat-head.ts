import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getChatHeadHandler = new Hono()
  .get(
    '/getChatHead',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getChatHead',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ padID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
