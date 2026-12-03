import { t, type UnwrapSchema } from 'elysia'

export const GetchatmemberscountModel = {
  postGetChatMembersCountBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target supergroup or channel (in the format `@channelusername`)',
    }),
  }),
  postGetChatMembersCountResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type GetchatmemberscountModel = {
  [k in keyof typeof GetchatmemberscountModel]: UnwrapSchema<(typeof GetchatmemberscountModel)[k]>
}
