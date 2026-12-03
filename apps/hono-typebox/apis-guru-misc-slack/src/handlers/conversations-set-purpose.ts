import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const conversationsSetPurposeHandler = new Hono().post(
  '/conversations.setPurpose',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({
      channel: Type.Optional(Type.String({ description: 'Conversation to set the purpose of' })),
      purpose: Type.Optional(Type.String({ description: 'A new, specialer purpose' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
