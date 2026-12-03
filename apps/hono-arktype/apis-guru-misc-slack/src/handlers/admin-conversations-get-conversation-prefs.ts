import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminConversationsGetConversationPrefsHandler = new Hono().get(
  '/admin.conversations.getConversationPrefs',
  sValidator('query', type({ channel_id: 'string' })),
  sValidator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
