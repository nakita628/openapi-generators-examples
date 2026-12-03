import { t, type UnwrapSchema } from 'elysia'

export const UnpinallchatmessagesModel = {
  postUnpinAllChatMessagesBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
  }),
  postUnpinAllChatMessagesResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type UnpinallchatmessagesModel = {
  [k in keyof typeof UnpinallchatmessagesModel]: UnwrapSchema<(typeof UnpinallchatmessagesModel)[k]>
}
