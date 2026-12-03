import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsMessageSchema } from '../../components/schemas'

export const ConversationsHistoryModel = {
  conversations_historyQuery: t.Object({
    token: t.Optional(t.String()),
    channel: t.Optional(t.String()),
    latest: t.Optional(t.Number()),
    oldest: t.Optional(t.Number()),
    inclusive: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
  }),
  conversations_historyResponse200: t.Object(
    {
      channel_actions_count: t.Integer({ maximum: 9007199254740991 }),
      channel_actions_ts: t.Array(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Unknown()])),
      has_more: t.Boolean(),
      messages: t.Array(ObjsMessageSchema, { minItems: 1, uniqueItems: true }),
      ok: DefsOkTrueSchema,
      pin_count: t.Integer({ maximum: 9007199254740991 }),
    },
    {
      additionalProperties: false,
      title: 'conversations.history success schema',
      description: 'Schema for successful response from conversations.history method',
    },
  ),
  conversations_historyResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'missing_scope',
          'channel_not_found',
          'invalid_ts_latest',
          'invalid_ts_oldest',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'invalid_arg_name',
          'invalid_array_arg',
          'invalid_charset',
          'invalid_form_data',
          'invalid_post_type',
          'missing_post_type',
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
      title: 'conversations.history error schema',
      description: 'Schema for error response from conversations.history method',
    },
  ),
} as const

export type ConversationsHistoryModel = {
  [k in keyof typeof ConversationsHistoryModel]: UnwrapSchema<(typeof ConversationsHistoryModel)[k]>
}
