import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminConversationsConverttoprivateModel = {
  admin_conversations_convertToPrivateHeaders: t.Object({ token: t.String() }),
  admin_conversations_convertToPrivateBody: t.Object({
    channel_id: t.String({ description: 'The channel to convert to private.' }),
  }),
  admin_conversations_convertToPrivateResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'admin.conversations.convertToPrivate schema',
      description: 'Schema for successful response of admin.conversations.convertToPrivate',
    },
  ),
  admin_conversations_convertToPrivateResponsedefault: t.Object(
    {
      error: t.UnionEnum(
        [
          'feature_not_enabled',
          'restricted_action',
          'name_taken',
          'channel_not_found',
          'channel_type_not_supported',
          'default_org_wide_channel',
          'method_not_supported_for_channel_type',
          'could_not_convert_channel',
          'external_channel_migrating',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'admin.conversations.convertToPrivate error schema',
      description: 'Schema for error response from admin.conversations.convertToPrivate',
    },
  ),
} as const

export type AdminConversationsConverttoprivateModel = {
  [k in keyof typeof AdminConversationsConverttoprivateModel]: UnwrapSchema<
    (typeof AdminConversationsConverttoprivateModel)[k]
  >
}
