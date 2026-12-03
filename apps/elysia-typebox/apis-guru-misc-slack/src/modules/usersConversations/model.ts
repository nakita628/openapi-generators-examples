import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsConversationSchema,
} from '../../components/schemas'

export const UsersConversationsModel = {
  users_conversationsQuery: t.Object({
    token: t.Optional(t.String()),
    user: t.Optional(t.String()),
    types: t.Optional(t.String()),
    exclude_archived: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
  }),
  users_conversationsResponse200: t.Object(
    {
      channels: t.Array(ObjsConversationSchema, { uniqueItems: true }),
      ok: DefsOkTrueSchema,
      response_metadata: t.Optional(
        t.Object({ next_cursor: t.String() }, { additionalProperties: false }),
      ),
    },
    {
      title: 'users.conversations success schema',
      description:
        'Schema for successful response from users.conversations method. Returned conversation objects do not include `num_members` or `is_member`',
    },
  ),
  users_conversationsResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'method_not_supported_for_channel_type',
          'missing_scope',
          'invalid_types',
          'invalid_cursor',
          'invalid_limit',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'token_revoked',
          'no_permission',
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
          'fatal_error',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'users.conversations error schema',
      description: 'Schema for error response from users.conversations method',
    },
  ),
} as const

export type UsersConversationsModel = {
  [k in keyof typeof UsersConversationsModel]: UnwrapSchema<(typeof UsersConversationsModel)[k]>
}
