import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pinsListHandler = new Hono().get(
  '/pins.list',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String, channel: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
