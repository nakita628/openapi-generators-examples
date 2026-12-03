import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsConversationSchema,
} from '../../components/schemas'

export const ConversationsListModel = {
  conversations_listQuery: t.Object({
    token: t.Optional(t.String()),
    exclude_archived: t.Optional(t.Boolean()),
    types: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
  }),
  conversations_listResponse200: t.Object(
    {
      channels: t.Array(ObjsConversationSchema, { uniqueItems: true }),
      ok: DefsOkTrueSchema,
      response_metadata: t.Optional(
        t.Object({ next_cursor: t.String() }, { additionalProperties: false }),
      ),
    },
    {
      additionalProperties: false,
      title: 'conversations.list success schema',
      description: 'Schema for successful response from conversations.list method',
    },
  ),
  conversations_listResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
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
      title: 'conversations.list error schema',
      description: 'Schema for error response from conversations.list method',
    },
  ),
} as const

export type ConversationsListModel = {
  [k in keyof typeof ConversationsListModel]: UnwrapSchema<(typeof ConversationsListModel)[k]>
}
