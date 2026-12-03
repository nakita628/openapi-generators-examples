import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const chatDeleteScheduledMessageHandler = new Hono().post(
  '/chat.deleteScheduledMessage',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      'as_user?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
        ),
      channel: type('string').describe('The channel the scheduled_message is posting to'),
      scheduled_message_id: type('string').describe(
        '`scheduled_message_id` returned from call to chat.scheduleMessage',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
