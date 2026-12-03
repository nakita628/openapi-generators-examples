import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const chatDeleteScheduledMessageHandler = new Hono().post(
  '/chat.deleteScheduledMessage',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      as_user: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
          ),
        ),
      ),
      channel: v.pipe(v.string(), v.description('The channel the scheduled_message is posting to')),
      scheduled_message_id: v.pipe(
        v.string(),
        v.description('`scheduled_message_id` returned from call to chat.scheduleMessage'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
