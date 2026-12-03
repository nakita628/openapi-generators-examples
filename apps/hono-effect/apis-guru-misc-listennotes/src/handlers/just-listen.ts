import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const justListenHandler = new Hono().get(
  '/just_listen',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
