import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getareacodeHandler = new Hono().get(
  '/getareacode',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, areacode: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
