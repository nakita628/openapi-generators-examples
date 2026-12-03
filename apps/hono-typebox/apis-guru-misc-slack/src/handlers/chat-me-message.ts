import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const chatMeMessageHandler = new Hono().post(
  '/chat.meMessage',
  tbValidator('header', Type.Object({ token: Type.Optional(Type.String()) })),
  tbValidator(
    'form',
    Type.Object({
      channel: Type.Optional(
        Type.String({
          description:
            'Channel to send message to. Can be a public channel, private group or IM channel. Can be an encoded ID, or a name.',
        }),
      ),
      text: Type.Optional(Type.String({ description: 'Text of the message to send.' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
