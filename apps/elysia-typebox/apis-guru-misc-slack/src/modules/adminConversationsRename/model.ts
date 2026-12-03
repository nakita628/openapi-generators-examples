import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminConversationsRenameModel = {
  admin_conversations_renameHeaders: t.Object({ token: t.String() }),
  admin_conversations_renameBody: t.Object({
    channel_id: t.String({ description: 'The channel to rename.' }),
    name: t.String(),
  }),
  admin_conversations_renameResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'admin.conversations.rename schema',
      description: 'Schema for successful response of admin.conversations.rename',
    },
  ),
  admin_conversations_renameResponsedefault: t.Object(
    {
      error: t.UnionEnum(
        [
          'feature_not_enabled',
          'channel_not_found',
          'channel_type_not_supported',
          'restricted_action',
          'could_not_rename_channel',
          'default_org_wide_channel',
          'name_taken',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'admin.conversations.unarchive error schema',
      description: 'Schema for error response from admin.conversations.rename',
    },
  ),
} as const

export type AdminConversationsRenameModel = {
  [k in keyof typeof AdminConversationsRenameModel]: UnwrapSchema<
    (typeof AdminConversationsRenameModel)[k]
  >
}
