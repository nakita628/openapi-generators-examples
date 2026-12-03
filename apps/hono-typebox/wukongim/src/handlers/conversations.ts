import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  ClearUnreadRequestSchema,
  SetUnreadRequestSchema,
  DeleteConversationRequestSchema,
} from '../components'

export const conversationsHandler = new Hono()
  .post('/conversations/clearUnread', tbValidator('json', ClearUnreadRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/conversations/setUnread', tbValidator('json', SetUnreadRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/conversations/delete', tbValidator('json', DeleteConversationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/conversations/activate', tbValidator('json', DeleteConversationRequestSchema), (c) => { throw new Error('Not implemented') })
