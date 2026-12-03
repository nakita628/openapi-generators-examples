import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminConversationsGetconversationprefsModel = {
  admin_conversations_getConversationPrefsQuery: t.Object({ channel_id: t.String() }),
  admin_conversations_getConversationPrefsHeaders: t.Object({ token: t.String() }),
  admin_conversations_getConversationPrefsResponse200: t.Object(
    {
      ok: DefsOkTrueSchema,
      prefs: t.Optional(
        t.Object({
          can_thread: t.Optional(
            t.Object({
              type: t.Optional(t.Array(t.String())),
              user: t.Optional(t.Array(t.String())),
            }),
          ),
          who_can_post: t.Optional(
            t.Object({
              type: t.Optional(t.Array(t.String())),
              user: t.Optional(t.Array(t.String())),
            }),
          ),
        }),
      ),
    },
    {
      additionalProperties: false,
      title: 'admin.conversations.getConversationPrefs schema',
      description: 'Schema for successful response of admin.conversations.getConversationPrefs',
    },
  ),
  admin_conversations_getConversationPrefsResponsedefault: t.Object(
    {
      error: t.UnionEnum(
        [
          'feature_not_enabled',
          'not_an_admin',
          'not_an_enterprise',
          'restricted_action',
          'missing_scope',
          'channel_not_found',
          'channel_type_not_supported',
          'could_not_get_conversation_prefs',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'admin.conversations.unarchive error schema',
      description: 'Schema for error response from admin.conversations.getConversationPrefs',
    },
  ),
} as const

export type AdminConversationsGetconversationprefsModel = {
  [k in keyof typeof AdminConversationsGetconversationprefsModel]: UnwrapSchema<
    (typeof AdminConversationsGetconversationprefsModel)[k]
  >
}
