import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminConversationsInviteModel = {
  admin_conversations_inviteHeaders: t.Object({ token: t.String() }),
  admin_conversations_inviteBody: t.Object({
    channel_id: t.String({ description: 'The channel that the users will be invited to.' }),
    user_ids: t.String({ description: 'The users to invite.' }),
  }),
  admin_conversations_inviteResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'admin.conversations.invite schema',
      description: 'Schema for successful response of admin.conversations.invite',
    },
  ),
  admin_conversations_inviteResponsedefault: t.Object(
    {
      error: t.UnionEnum(
        [
          'feature_not_enabled',
          'channel_not_found',
          'channel_type_not_supported',
          'default_org_wide_channel',
          'restricted_action',
          'user_must_be_admin',
          'failed_for_some_users',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      title: 'admin.conversations.invite error schema',
      description: 'Schema for error response from admin.conversations.invite',
    },
  ),
} as const

export type AdminConversationsInviteModel = {
  [k in keyof typeof AdminConversationsInviteModel]: UnwrapSchema<
    (typeof AdminConversationsInviteModel)[k]
  >
}
