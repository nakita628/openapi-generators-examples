import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminConversationsInviteHandler = new Hono().post(
  '/admin.conversations.invite',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      channel_id: type('string').describe('The channel that the users will be invited to.'),
      user_ids: type('string').describe('The users to invite.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
