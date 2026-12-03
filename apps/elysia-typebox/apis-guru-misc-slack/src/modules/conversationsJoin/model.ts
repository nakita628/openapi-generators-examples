import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsConversationSchema,
} from '../../components/schemas'

export const ConversationsJoinModel = {
  conversations_joinHeaders: t.Object({ token: t.Optional(t.String()) }),
  conversations_joinBody: t.Object({
    channel: t.Optional(t.String({ description: 'ID of conversation to join' })),
  }),
  conversations_joinResponse200: t.Object(
    {
      channel: ObjsConversationSchema,
      ok: DefsOkTrueSchema,
      response_metadata: t.Optional(
        t.Object(
          { warnings: t.Optional(t.Array(t.String(), { minItems: 1, uniqueItems: true })) },
          { title: 'Response metadata' },
        ),
      ),
      warning: t.Optional(t.String()),
    },
    {
      additionalProperties: false,
      title: 'conversations.join success schema',
      description: 'Schema for successful response from conversations.join method',
    },
  ),
  conversations_joinResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'method_not_supported_for_channel_type',
          'missing_scope',
          'channel_not_found',
          'is_archived',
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
      title: 'conversations.join error schema',
      description: 'Schema for error response from conversations.join method',
    },
  ),
} as const

export type ConversationsJoinModel = {
  [k in keyof typeof ConversationsJoinModel]: UnwrapSchema<(typeof ConversationsJoinModel)[k]>
}
