import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const conversationsLeaveHandler = new Hono().post(
  '/conversations.leave',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({ channel: Type.Optional(Type.String({ description: 'Conversation to leave' })) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
