import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const tokenHandler = new Hono().get(
  '/token',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-sftpgo-otp': Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
