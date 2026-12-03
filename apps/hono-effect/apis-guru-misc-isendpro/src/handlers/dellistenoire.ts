import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dellistenoireHandler = new Hono().post(
  '/dellistenoire',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        keyid: Schema.String,
        delListeNoire: Schema.Literal('1'),
        num: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
