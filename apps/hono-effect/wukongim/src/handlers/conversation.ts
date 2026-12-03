import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ConversationListRequestSchema, LegacyConversationSyncRequestSchema } from '../components'

export const conversationHandler = new Hono()
  .post(
    '/conversation/list',
    sValidator('json', Schema.toStandardSchemaV1(ConversationListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversation/sync',
    sValidator('json', Schema.toStandardSchemaV1(LegacyConversationSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
