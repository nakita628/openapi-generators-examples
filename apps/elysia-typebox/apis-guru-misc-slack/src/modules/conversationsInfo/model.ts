import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsConversationSchema,
} from '../../components/schemas'

export const ConversationsInfoModel = {
  conversations_infoQuery: t.Object({
    token: t.Optional(t.String()),
    channel: t.Optional(t.String()),
    include_locale: t.Optional(t.Boolean()),
    include_num_members: t.Optional(t.Boolean()),
  }),
  conversations_infoResponse200: t.Object(
    { channel: ObjsConversationSchema, ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'conversations.info success schema',
      description: 'Schema for successful response conversations.info',
    },
  ),
  conversations_infoResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'missing_scope',
          'channel_not_found',
          'team_added_to_org',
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
      title: 'conversations.info error schema',
      description: 'Schema for error response from conversations.info method',
    },
  ),
} as const

export type ConversationsInfoModel = {
  [k in keyof typeof ConversationsInfoModel]: UnwrapSchema<(typeof ConversationsInfoModel)[k]>
}
