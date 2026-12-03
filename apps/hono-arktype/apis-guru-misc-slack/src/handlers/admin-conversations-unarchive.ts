import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminConversationsUnarchiveHandler = new Hono().post(
  '/admin.conversations.unarchive',
  sValidator('header', type({ token: 'string' })),
  sValidator('form', type({ channel_id: type('string').describe('The channel to unarchive.') })),
  (c) => { throw new Error('Not implemented') },
)
