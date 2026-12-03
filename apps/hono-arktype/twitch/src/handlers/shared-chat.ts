import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sharedChatHandler = new Hono().get(
  '/shared_chat/session',
  sValidator('query', type({ broadcaster_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
