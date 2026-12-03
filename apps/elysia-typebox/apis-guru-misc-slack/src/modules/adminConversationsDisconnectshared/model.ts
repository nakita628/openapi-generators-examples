import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminConversationsDisconnectsharedModel = {
  admin_conversations_disconnectSharedHeaders: t.Object({ token: t.String() }),
  admin_conversations_disconnectSharedBody: t.Object({
    channel_id: t.String({ description: 'The channel to be disconnected from some workspaces.' }),
    leaving_team_ids: t.Optional(
      t.String({
        description:
          'The team to be removed from the channel. Currently only a single team id can be specified.',
      }),
    ),
  }),
  admin_conversations_disconnectSharedResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'admin.conversations.rename schema',
      description: 'Schema for successful response of admin.conversations.disconnectShared',
    },
  ),
  admin_conversations_disconnectSharedResponsedefault: t.Object(
    {
      error: t.UnionEnum(
        [
          'feature_not_enabled',
          'not_an_admin',
          'not_an_enterprise',
          'channel_not_found',
          'not_supported',
          'team_not_found',
          'restricted_action',
          'missing_scope',
          'leaving_team_not_in_channel',
          'no_teams_to_disconnect',
          'leaving_team_required',
          'cannot_kick_team',
          'cannot_kick_home_team',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'admin.conversations.disconnectShared error schema',
      description: 'Schema for error response from admin.conversations.disconnectShared',
    },
  ),
} as const

export type AdminConversationsDisconnectsharedModel = {
  [k in keyof typeof AdminConversationsDisconnectsharedModel]: UnwrapSchema<
    (typeof AdminConversationsDisconnectsharedModel)[k]
  >
}
