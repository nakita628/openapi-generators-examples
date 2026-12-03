import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, ObjsChannelSchema } from '../../components/schemas'

export const AdminConversationsSearchModel = {
  admin_conversations_searchQuery: t.Object({
    team_ids: t.Optional(t.String()),
    query: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    search_channel_types: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    sort_dir: t.Optional(t.String()),
  }),
  admin_conversations_searchHeaders: t.Object({ token: t.String() }),
  admin_conversations_searchResponse200: t.Object(
    { channels: t.Array(ObjsChannelSchema), next_cursor: t.String() },
    {
      additionalProperties: false,
      title: 'admin.conversations.search schema',
      description: 'Schema for successful response of admin.conversations.search',
    },
  ),
  admin_conversations_searchResponsedefault: t.Object(
    {
      error: t.UnionEnum(
        [
          'feature_not_enabled',
          'not_an_admin',
          'not_an_enterprise',
          'team_not_found',
          'not_allowed',
          'invalid_auth',
          'invalid_cursor',
          'invalid_search_channel_type',
          'invalid_sort',
          'invalid_sort_dir',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'admin.conversations.search error schema',
      description: 'Schema for error response from admin.conversations.search',
    },
  ),
} as const

export type AdminConversationsSearchModel = {
  [k in keyof typeof AdminConversationsSearchModel]: UnwrapSchema<
    (typeof AdminConversationsSearchModel)[k]
  >
}
