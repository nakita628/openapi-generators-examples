import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const FilesRemoteUpdateModel = {
  files_remote_updateBody: t.Object({
    external_id: t.Optional(t.String({ description: 'Creator defined GUID for the file.' })),
    external_url: t.Optional(t.String({ description: 'URL of the remote file.' })),
    file: t.Optional(t.String({ description: 'Specify a file by providing its ID.' })),
    filetype: t.Optional(t.String({ description: 'type of file' })),
    indexable_file_contents: t.Optional(
      t.String({
        description:
          'File containing contents that can be used to improve searchability for the remote file.',
      }),
    ),
    preview_image: t.Optional(
      t.String({ description: 'Preview of the document via `multipart/form-data`.' }),
    ),
    title: t.Optional(t.String({ description: 'Title of the file being shared.' })),
    token: t.Optional(
      t.String({ description: 'Authentication token. Requires scope: `remote_files:write`' }),
    ),
  }),
  files_remote_updateResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  files_remote_updateResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type FilesRemoteUpdateModel = {
  [k in keyof typeof FilesRemoteUpdateModel]: UnwrapSchema<(typeof FilesRemoteUpdateModel)[k]>
}
