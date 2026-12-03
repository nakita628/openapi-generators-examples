import { t, type UnwrapSchema } from 'elysia'

export const LeavechatModel = {
  postLeaveChatBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
    }),
  }),
  postLeaveChatResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type LeavechatModel = {
  [k in keyof typeof LeavechatModel]: UnwrapSchema<(typeof LeavechatModel)[k]>
}
