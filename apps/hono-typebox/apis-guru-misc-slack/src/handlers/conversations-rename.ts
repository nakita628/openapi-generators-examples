import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const conversationsRenameHandler = new Hono().post(
  '/conversations.rename',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({
      channel: Type.Optional(Type.String({ description: 'ID of conversation to rename' })),
      name: Type.Optional(Type.String({ description: 'New name for conversation.' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
