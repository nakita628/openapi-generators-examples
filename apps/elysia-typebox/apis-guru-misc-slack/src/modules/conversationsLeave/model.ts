import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ConversationsLeaveModel = {
  conversations_leaveHeaders: t.Object({ token: t.Optional(t.String()) }),
  conversations_leaveBody: t.Object({
    channel: t.Optional(t.String({ description: 'Conversation to leave' })),
  }),
  conversations_leaveResponse200: t.Object(
    { not_in_channel: t.Optional(t.Literal(true)), ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'conversations.leave success schema',
      description: 'Schema for successful response from conversations.leave method',
    },
  ),
  conversations_leaveResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'method_not_supported_for_channel_type',
          'last_member',
          'missing_scope',
          'channel_not_found',
          'is_archived',
          'cant_leave_general',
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
      title: 'conversations.leave error schema',
      description: 'Schema for error response from conversations.leave method',
    },
  ),
} as const

export type ConversationsLeaveModel = {
  [k in keyof typeof ConversationsLeaveModel]: UnwrapSchema<(typeof ConversationsLeaveModel)[k]>
}
