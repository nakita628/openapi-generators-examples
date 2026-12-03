import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  ClearUnreadRequestSchema,
  SetUnreadRequestSchema,
  DeleteConversationRequestSchema,
} from '../components'

export const conversationsHandler = new Hono()
  .post('/conversations/clearUnread', sValidator('json', ClearUnreadRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/conversations/setUnread', sValidator('json', SetUnreadRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/conversations/delete', sValidator('json', DeleteConversationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/conversations/activate', sValidator('json', DeleteConversationRequestSchema), (c) => { throw new Error('Not implemented') })
