import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const FilesCommentsDeleteModel = {
  files_comments_deleteHeaders: t.Object({ token: t.Optional(t.String()) }),
  files_comments_deleteBody: t.Object({
    file: t.Optional(t.String({ description: 'File to delete a comment from.' })),
    id: t.Optional(t.String({ description: 'The comment to delete.' })),
  }),
  files_comments_deleteResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'files.comments.delete schema',
      description: 'Schema for successful response files.comments.delete method',
    },
  ),
  files_comments_deleteResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'cant_delete',
          'comment_not_found',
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
      title: 'files.comments.delete error schema',
      description: 'Schema for error response files.comments.delete method',
    },
  ),
} as const

export type FilesCommentsDeleteModel = {
  [k in keyof typeof FilesCommentsDeleteModel]: UnwrapSchema<(typeof FilesCommentsDeleteModel)[k]>
}
