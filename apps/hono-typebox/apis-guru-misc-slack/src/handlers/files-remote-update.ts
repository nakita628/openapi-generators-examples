import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const filesRemoteUpdateHandler = new Hono().post(
  '/files.remote.update',
  tbValidator(
    'form',
    Type.Object({
      external_id: Type.Optional(
        Type.String({ description: 'Creator defined GUID for the file.' }),
      ),
      external_url: Type.Optional(Type.String({ description: 'URL of the remote file.' })),
      file: Type.Optional(Type.String({ description: 'Specify a file by providing its ID.' })),
      filetype: Type.Optional(Type.String({ description: 'type of file' })),
      indexable_file_contents: Type.Optional(
        Type.String({
          description:
            'File containing contents that can be used to improve searchability for the remote file.',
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
