import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const chatDeleteScheduledMessageHandler = new Hono().post(
  '/chat.deleteScheduledMessage',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      as_user: Type.Optional(
        Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
      ),
      channel: Type.String({ description: 'The channel the scheduled_message is posting to' }),
      scheduled_message_id: Type.String({
        description: '`scheduled_message_id` returned from call to chat.scheduleMessage',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
