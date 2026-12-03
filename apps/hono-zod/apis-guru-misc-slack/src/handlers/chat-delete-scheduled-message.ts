import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const chatDeleteScheduledMessageHandler = new Hono().post(
  '/chat.deleteScheduledMessage',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      as_user: z
        .stringbool()
        .meta({
          description:
            'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
        })
        .exactOptional(),
      channel: z.string().meta({ description: 'The channel the scheduled_message is posting to' }),
      scheduled_message_id: z
        .string()
        .meta({ description: '`scheduled_message_id` returned from call to chat.scheduleMessage' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
