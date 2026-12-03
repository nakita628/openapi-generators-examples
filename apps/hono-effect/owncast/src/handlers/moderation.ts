import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const moderationHandler = new Hono().get(
  '/moderation/chat/user/:userId',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ accessToken: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
