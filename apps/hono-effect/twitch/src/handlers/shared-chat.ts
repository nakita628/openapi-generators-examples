import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sharedChatHandler = new Hono().get(
  '/shared_chat/session',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ broadcaster_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
