import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-amz-security-token': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
