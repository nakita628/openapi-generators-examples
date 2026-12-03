import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MarkMessageAsReadRequestBodySchema, SendMessageRequestBodySchema } from '../components'

export const messagesHandler = new Hono()
  .post(
    '/messages',
    sValidator('json', Schema.toStandardSchemaV1(SendMessageRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/messages/:MessageID',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ MessageID: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(MarkMessageAsReadRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
