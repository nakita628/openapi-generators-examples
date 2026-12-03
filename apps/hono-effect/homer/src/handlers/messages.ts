import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const messagesHandler = new Hono()
  .get(
    '/messages/:messageId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:messageId/decoded',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
