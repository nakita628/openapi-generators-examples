import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsResponseMetadataSchema,
  ObjsUserSchema,
} from '../../components/schemas'

export const UsersListModel = {
  users_listQuery: t.Object({
    token: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    include_locale: t.Optional(t.Boolean()),
  }),
  users_listResponse200: t.Object(
    {
      cache_ts: t.Integer({ maximum: 9007199254740991 }),
      members: t.Array(ObjsUserSchema, { minItems: 1, uniqueItems: true }),
      ok: DefsOkTrueSchema,
      response_metadata: t.Optional(ObjsResponseMetadataSchema),
    },
    {
      additionalProperties: false,
      title: 'users.list schema',
      description: 'Schema for successful response from users.list method',
    },
  ),
  users_listResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'limit_required',
          'invalid_cursor',
          'not_authed',
          'invalid_auth',
          'account_inactive',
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
      title: 'users.list error schema',
      description: 'Schema for error response from users.list method',
    },
  ),
} as const

export type UsersListModel = {
  [k in keyof typeof UsersListModel]: UnwrapSchema<(typeof UsersListModel)[k]>
}
