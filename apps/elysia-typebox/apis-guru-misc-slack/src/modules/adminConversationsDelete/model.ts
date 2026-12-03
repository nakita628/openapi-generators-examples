import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminConversationsDeleteModel = {
  admin_conversations_deleteHeaders: t.Object({ token: t.String() }),
  admin_conversations_deleteBody: t.Object({
    channel_id: t.String({ description: 'The channel to delete.' }),
  }),
  admin_conversations_deleteResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'admin.conversations.delete schema',
      description: 'Schema for successful response of admin.conversations.delete',
    },
  ),
  admin_conversations_deleteResponsedefault: t.Object(
    {
      error: t.UnionEnum(
        [
          'feature_not_enabled',
          'not_an_admin',
          'channel_not_found',
          'channel_type_not_supported',
          'default_org_wide_channel',
          'restricted_action',
          'could_not_delete_channel',
          'missing_scope',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'admin.conversations.delete error schema',
      description: 'Schema for error response from admin.conversations.delete',
    },
  ),
} as const

export type AdminConversationsDeleteModel = {
  [k in keyof typeof AdminConversationsDeleteModel]: UnwrapSchema<
    (typeof AdminConversationsDeleteModel)[k]
  >
}
