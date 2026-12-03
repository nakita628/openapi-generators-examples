import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const verifySecurityCodeHandler = new Hono().get(
  '/verify-security-code',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'security-code': Schema.String,
        'limit-by': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
