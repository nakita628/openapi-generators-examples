import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsCommentsSchema,
  ObjsFileSchema,
  ObjsPagingSchema,
  ObjsResponseMetadataSchema,
} from '../../components/schemas'

export const FilesInfoModel = {
  files_infoQuery: t.Object({
    token: t.Optional(t.String()),
    file: t.Optional(t.String()),
    count: t.Optional(t.String()),
    page: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
  }),
  files_infoResponse200: t.Object(
    {
      comments: ObjsCommentsSchema,
      content_html: t.Optional(t.Unknown()),
      editor: t.Optional(DefsUserIdSchema),
      file: ObjsFileSchema,
      ok: DefsOkTrueSchema,
      paging: t.Optional(ObjsPagingSchema),
      response_metadata: t.Optional(ObjsResponseMetadataSchema),
    },
    {
      additionalProperties: false,
      title: 'files.info schema',
      description: 'Schema for successful response from files.info method',
    },
  ),
  files_infoResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'file_not_found',
          'file_deleted',
          'timezone_count_failed',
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
      title: 'files.info error schema',
      description: 'Schema for error response from files.info method',
    },
  ),
} as const

export type FilesInfoModel = {
  [k in keyof typeof FilesInfoModel]: UnwrapSchema<(typeof FilesInfoModel)[k]>
}
