import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getemailinfoHandler = new Hono().get(
  '/getemailinfo',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, email: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
