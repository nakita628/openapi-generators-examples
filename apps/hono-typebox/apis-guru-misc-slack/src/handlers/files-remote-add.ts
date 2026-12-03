import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const filesRemoteAddHandler = new Hono().post(
  '/files.remote.add',
  tbValidator(
    'form',
    Type.Object({
      external_id: Type.Optional(
        Type.String({ description: 'Creator defined GUID for the file.' }),
      ),
      external_url: Type.Optional(Type.String({ description: 'URL of the remote file.' })),
      filetype: Type.Optional(Type.String({ description: 'type of file' })),
      indexable_file_contents: Type.Optional(
        Type.String({
          description:
            'A text file (txt, pdf, doc, etc.) containing textual search terms that are used to improve discovery of the remote file.',
        }),
      ),
      preview_image: Type.Optional(
        Type.String({ description: 'Preview of the document via `multipart/form-data`.' }),
      ),
      title: Type.Optional(Type.String({ description: 'Title of the file being shared.' })),
      token: Type.Optional(
        Type.String({ description: 'Authentication token. Requires scope: `remote_files:write`' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
