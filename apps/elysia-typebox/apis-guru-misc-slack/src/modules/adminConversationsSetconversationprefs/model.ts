import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminConversationsSetconversationprefsModel = {
  admin_conversations_setConversationPrefsHeaders: t.Object({ token: t.String() }),
  admin_conversations_setConversationPrefsBody: t.Object({
    channel_id: t.String({ description: 'The channel to set the prefs for' }),
    prefs: t.String({ description: 'The prefs for this channel in a stringified JSON format.' }),
  }),
  admin_conversations_setConversationPrefsResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'admin.conversations.setConversationPrefs schema',
      description: 'Schema for successful response of admin.conversations.setConversationPrefs',
    },
  ),
  admin_conversations_setConversationPrefsResponsedefault: t.Object(
    {
      error: t.UnionEnum(
        [
          'feature_not_enabled',
          'not_an_admin',
          'channel_not_found',
          'channel_type_not_supported',
          'restricted_action',
          'missing_scope',
          'could_not_set_channel_pref',
          'default_org_wide_channel',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'admin.conversations.setConversationPrefs error schema',
      description: 'Schema for error response from admin.conversations.setConversationPrefs',
    },
  ),
} as const

export type AdminConversationsSetconversationprefsModel = {
  [k in keyof typeof AdminConversationsSetconversationprefsModel]: UnwrapSchema<
    (typeof AdminConversationsSetconversationprefsModel)[k]
  >
}
