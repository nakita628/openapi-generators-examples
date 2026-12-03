import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ConversationsKickModel = {
  conversations_kickHeaders: t.Object({ token: t.Optional(t.String()) }),
  conversations_kickBody: t.Object({
    channel: t.Optional(t.String({ description: 'ID of conversation to remove user from.' })),
    user: t.Optional(t.String({ description: 'User ID to be removed.' })),
  }),
  conversations_kickResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'conversations.kick success schema',
      description: 'Schema for successful response conversations.kick method',
    },
  ),
  conversations_kickResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'method_not_supported_for_channel_type',
          'missing_scope',
          'channel_not_found',
          'user_not_found',
          'cant_kick_self',
          'not_in_channel',
          'cant_kick_from_general',
          'restricted_action',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'user_is_bot',
          'user_is_restricted',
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
      title: 'conversations.kick error schema',
      description: 'Schema for error response conversations.kick method',
    },
  ),
} as const

export type ConversationsKickModel = {
  [k in keyof typeof ConversationsKickModel]: UnwrapSchema<(typeof ConversationsKickModel)[k]>
}
