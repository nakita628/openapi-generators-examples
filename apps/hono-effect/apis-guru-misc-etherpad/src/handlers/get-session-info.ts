import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getSessionInfoHandler = new Hono()
  .get(
    '/getSessionInfo',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sessionID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getSessionInfo',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sessionID: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
