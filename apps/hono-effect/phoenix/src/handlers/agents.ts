import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LegacyChatRequestSchema } from '../components'

export const agentsHandler = new Hono().post(
  '/agents/server/sessions/:session_id/chat',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String }))),
  sValidator('json', Schema.toStandardSchemaV1(LegacyChatRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
