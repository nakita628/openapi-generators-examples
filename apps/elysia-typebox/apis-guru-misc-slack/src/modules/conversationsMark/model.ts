import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ConversationsMarkModel = {
  conversations_markHeaders: t.Object({ token: t.Optional(t.String()) }),
  conversations_markBody: t.Object({
    channel: t.Optional(
      t.String({ description: 'Channel or conversation to set the read cursor for.' }),
    ),
    ts: t.Optional(
      t.Numeric({
        description:
          'Unique identifier of message you want marked as most recently seen in this conversation.',
      }),
    ),
  }),
  conversations_markResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'conversations.mark success schema',
      description: 'Schema for successful response conversations.mark method',
    },
  ),
  conversations_markResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'method_not_supported_for_channel_type',
          'missing_scope',
          'channel_not_found',
          'invalid_timestamp',
          'not_in_channel',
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
          'not_allowed_token_type',
        ],
        { default: undefined },
      ),
      needed: t.Optional(t.String()),
      ok: DefsOkFalseSchema,
      provided: t.Optional(t.String()),
    },
    {
      additionalProperties: false,
      title: 'conversations.mark error schema',
      description: 'Schema for error response from conversations.mark method',
    },
  ),
} as const

export type ConversationsMarkModel = {
  [k in keyof typeof ConversationsMarkModel]: UnwrapSchema<(typeof ConversationsMarkModel)[k]>
}
