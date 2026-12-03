import { t, type UnwrapSchema } from 'elysia'

export const DeletemessageModel = {
  postDeleteMessageBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
    message_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Identifier of the message to delete',
    }),
  }),
  postDeleteMessageResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type DeletemessageModel = {
  [k in keyof typeof DeletemessageModel]: UnwrapSchema<(typeof DeletemessageModel)[k]>
}
