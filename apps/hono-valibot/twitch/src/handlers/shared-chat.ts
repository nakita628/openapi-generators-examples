import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sharedChatHandler = new Hono().get(
  '/shared_chat/session',
  sValidator('query', v.object({ broadcaster_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
