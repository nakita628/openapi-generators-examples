import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminConversationsGetConversationPrefsHandler = new Hono().get(
  '/admin.conversations.getConversationPrefs',
  sValidator('query', v.object({ channel_id: v.string() })),
  sValidator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
