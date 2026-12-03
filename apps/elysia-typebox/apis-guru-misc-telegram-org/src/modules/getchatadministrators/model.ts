import { t, type UnwrapSchema } from 'elysia'
import { ChatMemberSchema } from '../../components/schemas'

export const GetchatadministratorsModel = {
  postGetChatAdministratorsBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
    }),
  }),
  postGetChatAdministratorsResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Array(ChatMemberSchema),
  }),
} as const

export type GetchatadministratorsModel = {
  [k in keyof typeof GetchatadministratorsModel]: UnwrapSchema<
    (typeof GetchatadministratorsModel)[k]
  >
}
