import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsConversationSchema,
} from '../../components/schemas'

export const ConversationsSetpurposeModel = {
  conversations_setPurposeHeaders: t.Object({ token: t.Optional(t.String()) }),
  conversations_setPurposeBody: t.Object({
    channel: t.Optional(t.String({ description: 'Conversation to set the purpose of' })),
    purpose: t.Optional(t.String({ description: 'A new, specialer purpose' })),
  }),
  conversations_setPurposeResponse200: t.Object(
    { channel: ObjsConversationSchema, ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'conversations.setPurpose success schema',
      description: 'Schema for successful response from conversations.setPurpose method',
    },
  ),
  conversations_setPurposeResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'method_not_supported_for_channel_type',
          'missing_scope',
          'channel_not_found',
          'not_in_channel',
          'is_archived',
          'too_long',
          'user_is_restricted',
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
      title: 'conversations.setPurpose error schema',
      description: 'Schema for error response from conversations.setPurpose method',
    },
  ),
} as const

export type ConversationsSetpurposeModel = {
  [k in keyof typeof ConversationsSetpurposeModel]: UnwrapSchema<
    (typeof ConversationsSetpurposeModel)[k]
  >
}
