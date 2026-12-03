import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminConversationsInviteHandler = new Hono().post(
  '/admin.conversations.invite',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      channel_id: Type.String({ description: 'The channel that the users will be invited to.' }),
      user_ids: Type.String({ description: 'The users to invite.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
