import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsConversationSchema,
} from '../../components/schemas'

export const ConversationsCreateModel = {
  conversations_createHeaders: t.Object({ token: t.Optional(t.String()) }),
  conversations_createBody: t.Object({
    is_private: t.Optional(
      t.BooleanString({ description: 'Create a private channel instead of a public one' }),
    ),
    name: t.Optional(t.String({ description: 'Name of the public or private channel to create' })),
  }),
  conversations_createResponse200: t.Object(
    { channel: ObjsConversationSchema, ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'conversations.create success schema',
      description: 'Schema for successful response conversations.create method',
    },
  ),
  conversations_createResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      detail: t.Optional(t.String()),
      error: t.UnionEnum(
        [
          'method_not_supported_for_channel_type',
          'missing_scope',
          'name_taken',
          'restricted_action',
          'no_channel',
          'invalid_name_required',
          'invalid_name_punctuation',
          'invalid_name_maxlength',
          'invalid_name_specials',
          'invalid_name',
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
      title: 'conversations.create error schema',
      description: 'Schema for error response from conversations.create method',
    },
  ),
} as const

export type ConversationsCreateModel = {
  [k in keyof typeof ConversationsCreateModel]: UnwrapSchema<(typeof ConversationsCreateModel)[k]>
}
