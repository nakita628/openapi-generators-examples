import { t, type UnwrapSchema } from 'elysia'

export const KickchatmemberModel = {
  postKickChatMemberBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target group or username of the target supergroup or channel (in the format `@channelusername`)',
    }),
    until_date: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Date when the user will be unbanned, unix time. If user is banned for more than 366 days or less than 30 seconds from the current time they are considered to be banned forever',
      }),
    ),
    user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Unique identifier of the target user',
    }),
  }),
  postKickChatMemberResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type KickchatmemberModel = {
  [k in keyof typeof KickchatmemberModel]: UnwrapSchema<(typeof KickchatmemberModel)[k]>
}
