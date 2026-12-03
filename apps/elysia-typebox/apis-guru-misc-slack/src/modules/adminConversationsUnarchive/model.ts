import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminConversationsUnarchiveModel = {
  admin_conversations_unarchiveHeaders: t.Object({ token: t.String() }),
  admin_conversations_unarchiveBody: t.Object({
    channel_id: t.String({ description: 'The channel to unarchive.' }),
  }),
  admin_conversations_unarchiveResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'admin.conversations.unarchive schema',
      description: 'Schema for successful response of admin.conversations.unarchive',
    },
  ),
  admin_conversations_unarchiveResponsedefault: t.Object(
    {
      error: t.UnionEnum(
        [
          'feature_not_enabled',
          'channel_not_found',
          'channel_not_archived',
          'channel_type_not_supported',
          'restricted_action',
          'could_not_unarchive_channel',
          'default_org_wide_channel',
          'missing_scope',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'admin.conversations.unarchive error schema',
      description: 'Schema for error response from admin.conversations.unarchive',
    },
  ),
} as const

export type AdminConversationsUnarchiveModel = {
  [k in keyof typeof AdminConversationsUnarchiveModel]: UnwrapSchema<
    (typeof AdminConversationsUnarchiveModel)[k]
  >
}
