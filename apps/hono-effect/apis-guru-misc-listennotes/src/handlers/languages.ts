import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const languagesHandler = new Hono().get(
  '/languages',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
