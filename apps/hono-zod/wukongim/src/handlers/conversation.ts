import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ConversationListRequestSchema, LegacyConversationSyncRequestSchema } from '../components'

export const conversationHandler = new Hono()
  .post('/conversation/list', sValidator('json', ConversationListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/conversation/sync', sValidator('json', LegacyConversationSyncRequestSchema), (c) => { throw new Error('Not implemented') })
