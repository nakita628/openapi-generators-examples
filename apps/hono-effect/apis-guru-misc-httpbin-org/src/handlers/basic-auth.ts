import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const basicAuthHandler = new Hono().get(
  '/basic-auth/:user/:passwd',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, passwd: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
