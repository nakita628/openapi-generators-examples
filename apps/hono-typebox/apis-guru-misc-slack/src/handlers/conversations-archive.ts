import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const conversationsArchiveHandler = new Hono().post(
  '/conversations.archive',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({
      channel: Type.Optional(Type.String({ description: 'ID of conversation to archive' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
