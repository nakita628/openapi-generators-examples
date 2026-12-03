import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const setlistenoireHandler = new Hono().post(
  '/setlistenoire',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        keyid: Schema.String,
        setlisteNoire: Schema.Literal('1'),
        num: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
