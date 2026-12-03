import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const chatMeMessageHandler = new Hono().post(
  '/chat.meMessage',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Channel to send message to. Can be a public channel, private group or IM channel. Can be an encoded ID, or a name.',
          }),
        ),
        text: Schema.optionalKey(
          Schema.String.annotate({ description: 'Text of the message to send.' }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
