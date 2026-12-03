import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminConversationsConvertToPrivateHandler = new Hono().post(
  '/admin.conversations.convertToPrivate',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({ channel_id: type('string').describe('The channel to convert to private.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
