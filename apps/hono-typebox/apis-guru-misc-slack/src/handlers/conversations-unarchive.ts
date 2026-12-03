import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const conversationsUnarchiveHandler = new Hono().post(
  '/conversations.unarchive',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({
      channel: Type.Optional(Type.String({ description: 'ID of conversation to unarchive' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
