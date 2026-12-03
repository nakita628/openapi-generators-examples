import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const FilesDeleteModel = {
  files_deleteHeaders: t.Object({ token: t.Optional(t.String()) }),
  files_deleteBody: t.Object({
    file: t.Optional(t.String({ description: 'ID of file to delete.' })),
  }),
  files_deleteResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'files.delete schema',
      description: 'Schema for successful response files.delete method',
    },
  ),
  files_deleteResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'file_not_found',
          'file_deleted',
          'cant_delete_file',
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
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'files.delete error schema',
      description: 'Schema for error response files.delete method',
    },
  ),
} as const

export type FilesDeleteModel = {
  [k in keyof typeof FilesDeleteModel]: UnwrapSchema<(typeof FilesDeleteModel)[k]>
}
