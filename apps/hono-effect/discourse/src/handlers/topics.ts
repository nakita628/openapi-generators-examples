import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const topicsHandler = new Hono()
  .get(
    '/topics/private-messages/:username.json',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/private-messages-sent/:username.json',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
