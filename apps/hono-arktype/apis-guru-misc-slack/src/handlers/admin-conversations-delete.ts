import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminConversationsDeleteHandler = new Hono().post(
  '/admin.conversations.delete',
  sValidator('header', type({ token: 'string' })),
  sValidator('form', type({ channel_id: type('string').describe('The channel to delete.') })),
  (c) => { throw new Error('Not implemented') },
)
