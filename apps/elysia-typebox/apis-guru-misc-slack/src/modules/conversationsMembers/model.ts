import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsUserIdSchema } from '../../components/schemas'

export const ConversationsMembersModel = {
  conversations_membersQuery: t.Object({
    token: t.Optional(t.String()),
    channel: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
  }),
  conversations_membersResponse200: t.Object(
    {
      members: t.Array(DefsUserIdSchema, { minItems: 1, uniqueItems: true }),
      ok: DefsOkTrueSchema,
      response_metadata: t.Object({ next_cursor: t.String() }, { additionalProperties: false }),
    },
    {
      additionalProperties: false,
      title: 'conversations.members success schema',
      description: 'Schema for successful response conversations.members method',
    },
  ),
  conversations_membersResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'channel_not_found',
          'invalid_limit',
          'invalid_cursor',
          'fetch_members_failed',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'invalid_arg_name',
          'invalid_array_arg',
          'invalid_charset',
          'invalid_form_data',
          'invalid_post_type',
          'missing_post_type',
          'team_added_to_org',
          'invalid_json',
          'json_not_object',
          'request_timeout',
          'upgrade_required',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'conversations.members error schema',
      description: 'Schema for error response conversations.members method',
    },
  ),
} as const

export type ConversationsMembersModel = {
  [k in keyof typeof ConversationsMembersModel]: UnwrapSchema<(typeof ConversationsMembersModel)[k]>
}
