import { t, type UnwrapSchema } from 'elysia'
import { DefsChannelIdSchema, DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ChatScheduledmessagesListModel = {
  chat_scheduledMessages_listQuery: t.Object({
    channel: t.Optional(t.String()),
    latest: t.Optional(t.Number()),
    oldest: t.Optional(t.Number()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
  }),
  chat_scheduledMessages_listHeaders: t.Object({ token: t.Optional(t.String()) }),
  chat_scheduledMessages_listResponse200: t.Object(
    {
      ok: DefsOkTrueSchema,
      response_metadata: t.Object({ next_cursor: t.String() }, { additionalProperties: false }),
      scheduled_messages: t.Array(
        t.Object(
          {
            channel_id: DefsChannelIdSchema,
            date_created: t.Integer({ maximum: 9007199254740991 }),
            id: t.String({ pattern: '^[Q][A-Z0-9]{8,}$' }),
            post_at: t.Integer({ maximum: 9007199254740991 }),
            text: t.Optional(t.String()),
          },
          { additionalProperties: false },
        ),
      ),
    },
    {
      additionalProperties: false,
      title: 'chat.scheduledMessages.list schema',
      description: 'Schema for successful response from chat.scheduledMessages.list method',
    },
  ),
  chat_scheduledMessages_listResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'invalid_channel',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'token_revoked',
          'no_permission',
          'org_login_required',
          'ekm_access_denied',
          'missing_scope',
          'invalid_arguments',
          'invalid_arg_name',
          'invalid_charset',
          'invalid_form_data',
          'invalid_post_type',
          'missing_post_type',
          'team_added_to_org',
          'invalid_json',
          'json_not_object',
          'request_timeout',
          'upgrade_required',
          'fatal_error',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'chat.scheduledMessages.list error schema',
      description: 'Schema for error response from chat.scheduledMessages.list method',
    },
  ),
} as const

export type ChatScheduledmessagesListModel = {
  [k in keyof typeof ChatScheduledmessagesListModel]: UnwrapSchema<
    (typeof ChatScheduledmessagesListModel)[k]
  >
}
