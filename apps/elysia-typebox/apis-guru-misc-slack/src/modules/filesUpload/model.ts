import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsFileSchema } from '../../components/schemas'

export const FilesUploadModel = {
  files_uploadBody: t.Object({
    channels: t.Optional(
      t.String({
        description: 'Comma-separated list of channel names or IDs where the file will be shared.',
      }),
    ),
    content: t.Optional(
      t.String({
        description:
          'File contents via a POST variable. If omitting this parameter, you must provide a `file`.',
      }),
    ),
    file: t.Optional(
      t.String({
        description:
          'File contents via `multipart/form-data`. If omitting this parameter, you must submit `content`.',
      }),
    ),
    filename: t.Optional(t.String({ description: 'Filename of file.' })),
    filetype: t.Optional(
      t.String({ description: 'A [file type](/types/file#file_types) identifier.' }),
    ),
    initial_comment: t.Optional(
      t.String({ description: 'The message text introducing the file in specified `channels`.' }),
    ),
    thread_ts: t.Optional(
      t.Numeric({
        description:
          "Provide another message's `ts` value to upload this file as a reply. Never use a reply's `ts` value; use its parent instead.",
      }),
    ),
    title: t.Optional(t.String({ description: 'Title of file.' })),
    token: t.Optional(
      t.String({ description: 'Authentication token. Requires scope: `files:write:user`' }),
    ),
  }),
  files_uploadResponse200: t.Object(
    { file: ObjsFileSchema, ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'files.upload schema',
      description: 'Schema for successful response files.upload method',
    },
  ),
  files_uploadResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'posting_to_general_channel_denied',
          'invalid_channel',
          'file_uploads_disabled',
          'file_uploads_except_images_disabled',
          'storage_limit_reached',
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
      title: 'files.upload error schema',
      description: 'Schema for error response files.upload method',
    },
  ),
} as const

export type FilesUploadModel = {
  [k in keyof typeof FilesUploadModel]: UnwrapSchema<(typeof FilesUploadModel)[k]>
}
