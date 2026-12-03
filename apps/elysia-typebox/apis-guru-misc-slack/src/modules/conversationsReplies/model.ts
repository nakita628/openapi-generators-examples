import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsTsSchema,
  DefsUserIdSchema,
  ObjsUserProfileShortSchema,
} from '../../components/schemas'

export const ConversationsRepliesModel = {
  conversations_repliesQuery: t.Object({
    token: t.Optional(t.String()),
    channel: t.Optional(t.String()),
    ts: t.Optional(t.Number()),
    latest: t.Optional(t.Number()),
    oldest: t.Optional(t.Number()),
    inclusive: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
  }),
  conversations_repliesResponse200: t.Object(
    {
      has_more: t.Optional(t.Boolean()),
      messages: t.Array(
        t.Array(
          t.Union([
            t.Object(
              {
                last_read: t.Optional(DefsTsSchema),
                latest_reply: t.Optional(DefsTsSchema),
                reply_count: t.Integer({ maximum: 9007199254740991 }),
                reply_users: t.Optional(t.Array(DefsUserIdSchema, { uniqueItems: true })),
                reply_users_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                source_team: t.Optional(DefsTeamSchema),
                subscribed: t.Boolean(),
                team: t.Optional(DefsTeamSchema),
                text: t.String(),
                thread_ts: DefsTsSchema,
                ts: DefsTsSchema,
                type: t.String(),
                unread_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                user: DefsUserIdSchema,
                user_profile: t.Optional(ObjsUserProfileShortSchema),
                user_team: t.Optional(DefsTeamSchema),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                is_starred: t.Optional(t.Boolean()),
                parent_user_id: DefsUserIdSchema,
                source_team: t.Optional(DefsTeamSchema),
                team: t.Optional(DefsTeamSchema),
                text: t.String(),
                thread_ts: DefsTsSchema,
                ts: DefsTsSchema,
                type: t.String(),
                user: DefsUserIdSchema,
                user_profile: t.Optional(ObjsUserProfileShortSchema),
                user_team: t.Optional(DefsTeamSchema),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
      ),
      ok: DefsOkTrueSchema,
    },
    {
      additionalProperties: false,
      title: 'conversations.replies success schema',
      description: 'Schema for successful response from conversations.replies method',
    },
  ),
  conversations_repliesResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'missing_scope',
          'channel_not_found',
          'thread_not_found',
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
      needed: t.Optional(t.String()),
      ok: DefsOkFalseSchema,
      provided: t.Optional(t.String()),
    },
    {
      additionalProperties: false,
      title: 'conversations.replies error schema',
      description: 'Schema for error response from conversations.replies method',
    },
  ),
} as const

export type ConversationsRepliesModel = {
  [k in keyof typeof ConversationsRepliesModel]: UnwrapSchema<(typeof ConversationsRepliesModel)[k]>
}
