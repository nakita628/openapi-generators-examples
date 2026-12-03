import { t, type UnwrapSchema } from 'elysia'

export const UnbanchatmemberModel = {
  postUnbanChatMemberBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target group or username of the target supergroup or channel (in the format `@username`)',
    }),
    only_if_banned: t.Optional(t.Boolean({ description: 'Do nothing if the user is not banned' })),
    user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Unique identifier of the target user',
    }),
  }),
  postUnbanChatMemberResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type UnbanchatmemberModel = {
  [k in keyof typeof UnbanchatmemberModel]: UnwrapSchema<(typeof UnbanchatmemberModel)[k]>
}
