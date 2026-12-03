import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ConversationListRequestSchema, LegacyConversationSyncRequestSchema } from '../components'

export const conversationHandler = new Hono()
  .post('/conversation/list', tbValidator('json', ConversationListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/conversation/sync', tbValidator('json', LegacyConversationSyncRequestSchema), (c) => { throw new Error('Not implemented') })
