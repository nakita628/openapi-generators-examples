import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const conversationsSetTopicHandler = new Hono().post(
  '/conversations.setTopic',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({
      channel: Type.Optional(Type.String({ description: 'Conversation to set the topic of' })),
      topic: Type.Optional(
        Type.String({
          description: 'The new topic string. Does not support formatting or linkification.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
