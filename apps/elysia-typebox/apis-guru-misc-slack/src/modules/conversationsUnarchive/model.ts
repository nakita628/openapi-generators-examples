import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ConversationsUnarchiveModel = {
  conversations_unarchiveHeaders: t.Object({ token: t.Optional(t.String()) }),
  conversations_unarchiveBody: t.Object({
    channel: t.Optional(t.String({ description: 'ID of conversation to unarchive' })),
  }),
  conversations_unarchiveResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'conversations.unarchive success schema',
      description: 'Schema for successful response from conversations.unarchive method',
    },
  ),
  conversations_unarchiveResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'method_not_supported_for_channel_type',
          'missing_scope',
          'channel_not_found',
          'not_archived',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'user_is_bot',
          'user_is_restricted',
          'user_is_ultra_restricted',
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
          'team_added_to_org',
          'missing_charset',
          'superfluous_charset',
        ],
        { default: undefined },
      ),
      needed: t.Optional(t.String()),
      ok: DefsOkFalseSchema,
      provided: t.Optional(t.String()),
    },
    {
      additionalProperties: false,
      title: 'conversations.unarchive error schema',
      description: 'Schema for error response from conversations.unarchive method',
    },
  ),
} as const

export type ConversationsUnarchiveModel = {
  [k in keyof typeof ConversationsUnarchiveModel]: UnwrapSchema<
    (typeof ConversationsUnarchiveModel)[k]
  >
}
