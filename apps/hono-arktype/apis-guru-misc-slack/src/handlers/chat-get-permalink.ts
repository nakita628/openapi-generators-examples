import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const chatGetPermalinkHandler = new Hono().get(
  '/chat.getPermalink',
  sValidator('query', type({ token: 'string', channel: 'string', message_ts: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
