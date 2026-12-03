import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const conversationsSetTopicHandler = new Hono().post(
  '/conversations.setTopic',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      channel: z.string().meta({ description: 'Conversation to set the topic of' }).exactOptional(),
      topic: z
        .string()
        .meta({
          description: 'The new topic string. Does not support formatting or linkification.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
