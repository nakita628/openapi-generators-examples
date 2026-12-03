import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const chatMeMessageHandler = new Hono().post(
  '/chat.meMessage',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      channel: z
        .string()
        .meta({
          description:
            'Channel to send message to. Can be a public channel, private group or IM channel. Can be an encoded ID, or a name.',
        })
        .exactOptional(),
      text: z.string().meta({ description: 'Text of the message to send.' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
