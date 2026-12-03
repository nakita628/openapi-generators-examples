import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ConversationsArchiveModel = {
  conversations_archiveHeaders: t.Object({ token: t.Optional(t.String()) }),
  conversations_archiveBody: t.Object({
    channel: t.Optional(t.String({ description: 'ID of conversation to archive' })),
  }),
  conversations_archiveResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'conversations.archive success schema',
      description: 'Schema for successful response conversations.archive method',
    },
  ),
  conversations_archiveResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'method_not_supported_for_channel_type',
          'missing_scope',
          'not_supported',
          'channel_not_found',
          'already_archived',
          'cant_archive_general',
          'restricted_action',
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
      title: 'conversations.archive error schema',
      description: 'Schema for error response from conversations.archive method',
    },
  ),
} as const

export type ConversationsArchiveModel = {
  [k in keyof typeof ConversationsArchiveModel]: UnwrapSchema<(typeof ConversationsArchiveModel)[k]>
}
