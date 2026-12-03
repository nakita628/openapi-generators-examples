import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminConversationsInviteHandler = new Hono().post(
  '/admin.conversations.invite',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channel_id: v.pipe(
        v.string(),
        v.description('The channel that the users will be invited to.'),
      ),
      user_ids: v.pipe(v.string(), v.description('The users to invite.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
