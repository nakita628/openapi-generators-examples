import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const conversationsKickHandler = new Hono().post(
  '/conversations.kick',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({
      channel: Type.Optional(
        Type.String({ description: 'ID of conversation to remove user from.' }),
      ),
      user: Type.Optional(Type.String({ description: 'User ID to be removed.' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
