import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const conversationsCloseHandler = new Hono().post(
  '/conversations.close',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({ channel: Type.Optional(Type.String({ description: 'Conversation to close.' })) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
