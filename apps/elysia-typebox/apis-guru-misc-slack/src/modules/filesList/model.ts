import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsFileSchema,
  ObjsPagingSchema,
} from '../../components/schemas'

export const FilesListModel = {
  files_listQuery: t.Object({
    token: t.Optional(t.String()),
    user: t.Optional(t.String()),
    channel: t.Optional(t.String()),
    ts_from: t.Optional(t.Number()),
    ts_to: t.Optional(t.Number()),
    types: t.Optional(t.String()),
    count: t.Optional(t.String()),
    page: t.Optional(t.String()),
    show_files_hidden_by_limit: t.Optional(t.Boolean()),
  }),
  files_listResponse200: t.Object(
    {
      files: t.Array(ObjsFileSchema, { minItems: 0, uniqueItems: true }),
      ok: DefsOkTrueSchema,
      paging: ObjsPagingSchema,
    },
    {
      additionalProperties: false,
      title: 'files.list schema',
      description: 'Schema for successful response from files.list method',
    },
  ),
  files_listResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'user_not_found',
          'unknown_type',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'no_permission',
          'user_is_bot',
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
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'files.list error schema',
      description: 'Schema for error response from files.list method',
    },
  ),
} as const

export type FilesListModel = {
  [k in keyof typeof FilesListModel]: UnwrapSchema<(typeof FilesListModel)[k]>
}
