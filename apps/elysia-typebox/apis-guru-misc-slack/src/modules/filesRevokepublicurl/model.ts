import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsFileSchema } from '../../components/schemas'

export const FilesRevokepublicurlModel = {
  files_revokePublicURLHeaders: t.Object({ token: t.Optional(t.String()) }),
  files_revokePublicURLBody: t.Object({
    file: t.Optional(t.String({ description: 'File to revoke' })),
  }),
  files_revokePublicURLResponse200: t.Object(
    { file: ObjsFileSchema, ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'files.revokePublicURL schema',
      description: 'Schema for successful response from files.revokePublicURL method',
    },
  ),
  files_revokePublicURLResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'file_not_found',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'token_revoked',
          'no_permission',
          'org_login_required',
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
          'fatal_error',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'files.revokePublicURL error schema',
      description: 'Schema for error response from files.revokePublicURL method',
    },
  ),
} as const

export type FilesRevokepublicurlModel = {
  [k in keyof typeof FilesRevokepublicurlModel]: UnwrapSchema<(typeof FilesRevokepublicurlModel)[k]>
}
