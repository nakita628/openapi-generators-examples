import { t, type UnwrapSchema } from 'elysia'
import { ChatMemberSchema } from '../../components/schemas'

export const GetchatmemberModel = {
  postGetChatMemberBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
    }),
    user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Unique identifier of the target user',
    }),
  }),
  postGetChatMemberResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: ChatMemberSchema,
  }),
} as const

export type GetchatmemberModel = {
  [k in keyof typeof GetchatmemberModel]: UnwrapSchema<(typeof GetchatmemberModel)[k]>
}
