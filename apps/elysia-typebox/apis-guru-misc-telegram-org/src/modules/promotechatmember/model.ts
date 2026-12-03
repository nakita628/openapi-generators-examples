import { t, type UnwrapSchema } from 'elysia'

export const PromotechatmemberModel = {
  postPromoteChatMemberBody: t.Object({
    can_change_info: t.Optional(
      t.Boolean({
        description:
          'Pass True, if the administrator can change chat title, photo and other settings',
      }),
    ),
    can_delete_messages: t.Optional(
      t.Boolean({
        description: 'Pass True, if the administrator can delete messages of other users',
      }),
    ),
    can_edit_messages: t.Optional(
      t.Boolean({
        description:
          'Pass True, if the administrator can edit messages of other users and can pin messages, channels only',
      }),
    ),
    can_invite_users: t.Optional(
      t.Boolean({
        description: 'Pass True, if the administrator can invite new users to the chat',
      }),
    ),
    can_pin_messages: t.Optional(
      t.Boolean({
        description: 'Pass True, if the administrator can pin messages, supergroups only',
      }),
    ),
    can_post_messages: t.Optional(
      t.Boolean({
        description: 'Pass True, if the administrator can create channel posts, channels only',
      }),
    ),
    can_promote_members: t.Optional(
      t.Boolean({
        description:
          'Pass True, if the administrator can add new administrators with a subset of their own privileges or demote administrators that he has promoted, directly or indirectly (promoted by administrators that were appointed by him)',
      }),
    ),
    can_restrict_members: t.Optional(
      t.Boolean({
        description: 'Pass True, if the administrator can restrict, ban or unban chat members',
      }),
    ),
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
    is_anonymous: t.Optional(
      t.Boolean({
        description: "Pass *True*, if the administrator's presence in the chat is hidden",
      }),
    ),
    user_id: t.Integer({
      maximum: 9007199254740991,
      description: 'Unique identifier of the target user',
    }),
  }),
  postPromoteChatMemberResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type PromotechatmemberModel = {
  [k in keyof typeof PromotechatmemberModel]: UnwrapSchema<(typeof PromotechatmemberModel)[k]>
}
