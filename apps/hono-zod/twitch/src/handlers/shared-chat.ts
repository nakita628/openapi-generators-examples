import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sharedChatHandler = new Hono().get(
  '/shared_chat/session',
  sValidator('query', z.object({ broadcaster_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
