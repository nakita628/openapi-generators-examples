import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const validateKanaHandler = new Hono().post(
  '/validate_kana',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ text: Schema.String.annotate({ description: '判定する対象の文字列' }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
