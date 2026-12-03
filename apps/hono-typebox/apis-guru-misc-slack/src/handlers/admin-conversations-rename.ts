import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminConversationsRenameHandler = new Hono().post(
  '/admin.conversations.rename',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      channel_id: Type.String({ description: 'The channel to rename.' }),
      name: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
