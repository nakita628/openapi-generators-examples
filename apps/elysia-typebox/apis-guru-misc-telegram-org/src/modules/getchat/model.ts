import { t, type UnwrapSchema } from 'elysia'
import { ChatSchema } from '../../components/schemas'

export const GetchatModel = {
  postGetChatBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
    }),
  }),
  postGetChatResponse200: t.Object({ ok: t.Boolean({ default: true }), result: ChatSchema }),
} as const

export type GetchatModel = {
  [k in keyof typeof GetchatModel]: UnwrapSchema<(typeof GetchatModel)[k]>
}
