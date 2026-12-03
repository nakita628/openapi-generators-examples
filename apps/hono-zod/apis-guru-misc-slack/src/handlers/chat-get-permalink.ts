import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const chatGetPermalinkHandler = new Hono().get(
  '/chat.getPermalink',
  sValidator('query', z.object({ token: z.string(), channel: z.string(), message_ts: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
