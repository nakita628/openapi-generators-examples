import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsTeamSchema } from '../../components/schemas'

export const AdminConversationsGetteamsModel = {
  admin_conversations_getTeamsQuery: t.Object({
    channel_id: t.String(),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  admin_conversations_getTeamsHeaders: t.Object({ token: t.String() }),
  admin_conversations_getTeamsResponse200: t.Object(
    {
      ok: DefsOkTrueSchema,
      response_metadata: t.Optional(
        t.Object({ next_cursor: t.String() }, { additionalProperties: false }),
      ),
      team_ids: t.Array(DefsTeamSchema),
    },
    {
      additionalProperties: false,
      title: 'admin.conversations.getTeams schema',
      description: 'Schema for successful response of admin.conversations.getTeams',
    },
  ),
  admin_conversations_getTeamsResponsedefault: t.Object(
    {
      error: t.UnionEnum(
        [
          'feature_not_enabled',
          'channel_not_found',
          'channel_type_not_supported',
          'unsupported_team_type',
          'restricted_action',
          'could_not_get_teams',
          'invalid_cursor',
          'invalid_limit',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'admin.conversations.getTeams error schema',
      description: 'Schema for error response from admin.conversations.getTeams',
    },
  ),
} as const

export type AdminConversationsGetteamsModel = {
  [k in keyof typeof AdminConversationsGetteamsModel]: UnwrapSchema<
    (typeof AdminConversationsGetteamsModel)[k]
  >
}
