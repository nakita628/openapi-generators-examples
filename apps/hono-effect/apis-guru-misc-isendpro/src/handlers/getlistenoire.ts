import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getlistenoireHandler = new Hono().post(
  '/getlistenoire',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ keyid: Schema.String, getListeNoire: Schema.Literal('1') }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
