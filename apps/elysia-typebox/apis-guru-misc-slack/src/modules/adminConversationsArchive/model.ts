import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminConversationsArchiveModel = {
  admin_conversations_archiveHeaders: t.Object({ token: t.String() }),
  admin_conversations_archiveBody: t.Object({
    channel_id: t.String({ description: 'The channel to archive.' }),
  }),
  admin_conversations_archiveResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'admin.conversations.archive schema',
      description: 'Schema for successful response of admin.conversations.archive',
    },
  ),
  admin_conversations_archiveResponsedefault: t.Object(
    {
      error: t.UnionEnum(
        [
          'feature_not_enabled',
          'channel_not_found',
          'channel_type_not_supported',
          'default_org_wide_channel',
          'already_archived',
          'cant_archive_general',
          'restricted_action',
          'could_not_archive_channel',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'admin.conversations.archive error schema',
      description: 'Schema for error response from admin.conversations.archive',
    },
  ),
} as const

export type AdminConversationsArchiveModel = {
  [k in keyof typeof AdminConversationsArchiveModel]: UnwrapSchema<
    (typeof AdminConversationsArchiveModel)[k]
  >
}
