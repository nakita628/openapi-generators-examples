import { t, type UnwrapSchema } from 'elysia'
import { ChatPermissionsSchema } from '../../components/schemas'

export const RestrictchatmemberModel = {
  postRestrictChatMemberBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
    }),
    permissions: ChatPermissionsSchema,
    until_date: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Date when restrictions will be lifted for the user, unix time. If user is restricted for more than 366 days or less than 30 seconds from the current time, they are considered to be restricted forever',
      }),
    ),
    user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Unique identifier of the target user',
    }),
  }),
  postRestrictChatMemberResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type RestrictchatmemberModel = {
  [k in keyof typeof RestrictchatmemberModel]: UnwrapSchema<(typeof RestrictchatmemberModel)[k]>
}
