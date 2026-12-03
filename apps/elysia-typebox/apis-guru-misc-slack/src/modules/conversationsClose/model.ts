import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ConversationsCloseModel = {
  conversations_closeHeaders: t.Object({ token: t.Optional(t.String()) }),
  conversations_closeBody: t.Object({
    channel: t.Optional(t.String({ description: 'Conversation to close.' })),
  }),
  conversations_closeResponse200: t.Object(
    {
      already_closed: t.Optional(t.Boolean()),
      no_op: t.Optional(t.Boolean()),
      ok: DefsOkTrueSchema,
    },
    {
      additionalProperties: false,
      title: 'conversations.close success schema',
      description: 'Schema for successful response conversations.close method',
    },
  ),
  conversations_closeResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'method_not_supported_for_channel_type',
          'channel_not_found',
          'user_does_not_own_channel',
          'missing_scope',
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
      title: 'conversations.close error schema',
      description: 'Schema for error response from conversations.close method',
    },
  ),
} as const

export type ConversationsCloseModel = {
  [k in keyof typeof ConversationsCloseModel]: UnwrapSchema<(typeof ConversationsCloseModel)[k]>
}
