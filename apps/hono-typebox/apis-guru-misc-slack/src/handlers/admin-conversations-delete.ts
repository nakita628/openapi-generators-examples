import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminConversationsDeleteHandler = new Hono().post(
  '/admin.conversations.delete',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({ channel_id: Type.String({ description: 'The channel to delete.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
