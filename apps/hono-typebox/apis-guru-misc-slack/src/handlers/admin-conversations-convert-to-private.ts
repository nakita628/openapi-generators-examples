import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminConversationsConvertToPrivateHandler = new Hono().post(
  '/admin.conversations.convertToPrivate',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({ channel_id: Type.String({ description: 'The channel to convert to private.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
