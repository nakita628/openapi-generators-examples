import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const FilesRemoteAddModel = {
  files_remote_addBody: t.Object({
    external_id: t.Optional(t.String({ description: 'Creator defined GUID for the file.' })),
    external_url: t.Optional(t.String({ description: 'URL of the remote file.' })),
    filetype: t.Optional(t.String({ description: 'type of file' })),
    indexable_file_contents: t.Optional(
      t.String({
        description:
          'A text file (txt, pdf, doc, etc.) containing textual search terms that are used to improve discovery of the remote file.',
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
  files_remote_addResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  files_remote_addResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type FilesRemoteAddModel = {
  [k in keyof typeof FilesRemoteAddModel]: UnwrapSchema<(typeof FilesRemoteAddModel)[k]>
}
