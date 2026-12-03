import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const voiceHandler = new Hono().post(
  '/voice',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'message-id': Schema.String,
        delivered: Schema.Literals([true, false, 0, 1]),
        timestamp: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
