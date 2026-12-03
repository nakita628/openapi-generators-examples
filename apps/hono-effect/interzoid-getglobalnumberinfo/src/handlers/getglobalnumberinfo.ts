import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getglobalnumberinfoHandler = new Hono().get(
  '/getglobalnumberinfo',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, intlnumber: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
