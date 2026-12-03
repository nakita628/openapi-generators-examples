import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminConversationsArchiveHandler = new Hono().post(
  '/admin.conversations.archive',
  sValidator('header', type({ token: 'string' })),
  sValidator('form', type({ channel_id: type('string').describe('The channel to archive.') })),
  (c) => { throw new Error('Not implemented') },
)
