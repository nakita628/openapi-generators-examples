import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsConversationSchema,
} from '../../components/schemas'

export const ConversationsRenameModel = {
  conversations_renameHeaders: t.Object({ token: t.Optional(t.String()) }),
  conversations_renameBody: t.Object({
    channel: t.Optional(t.String({ description: 'ID of conversation to rename' })),
    name: t.Optional(t.String({ description: 'New name for conversation.' })),
  }),
  conversations_renameResponse200: t.Object(
    { channel: ObjsConversationSchema, ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'conversations.rename success schema',
      description: 'Schema for successful response from conversations.rename method',
    },
  ),
  conversations_renameResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'user_is_restricted',
          'method_not_supported_for_channel_type',
          'missing_scope',
          'channel_not_found',
          'not_in_channel',
          'not_authorized',
          'invalid_name',
          'name_taken',
          'invalid_name_required',
          'invalid_name_punctuation',
          'invalid_name_maxlength',
          'invalid_name_specials',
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
        ],
        { default: undefined },
      ),
      needed: t.Optional(t.String()),
      ok: DefsOkFalseSchema,
      provided: t.Optional(t.String()),
    },
    {
      additionalProperties: false,
      title: 'conversations.rename error schema',
      description: 'Schema for error response from conversations.rename method',
    },
  ),
} as const

export type ConversationsRenameModel = {
  [k in keyof typeof ConversationsRenameModel]: UnwrapSchema<(typeof ConversationsRenameModel)[k]>
}
