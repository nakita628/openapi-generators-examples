import { t, type UnwrapSchema } from 'elysia'
import { MessageSchema } from '../../components/schemas'

export const ForwardmessageModel = {
  postForwardMessageBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
    disable_notification: t.Optional(
      t.Boolean({
        description:
          'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
      }),
    ),
    from_chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the chat where the original message was sent (or channel username in the format `@channelusername`)',
    }),
    message_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Message identifier in the chat specified in *from\\_chat\\_id*',
    }),
  }),
  postForwardMessageResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: MessageSchema,
  }),
} as const

export type ForwardmessageModel = {
  [k in keyof typeof ForwardmessageModel]: UnwrapSchema<(typeof ForwardmessageModel)[k]>
}
