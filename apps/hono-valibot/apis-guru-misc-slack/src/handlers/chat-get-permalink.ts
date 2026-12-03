import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const chatGetPermalinkHandler = new Hono().get(
  '/chat.getPermalink',
  sValidator('query', v.object({ token: v.string(), channel: v.string(), message_ts: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
