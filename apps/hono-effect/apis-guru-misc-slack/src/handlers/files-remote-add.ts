import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const filesRemoteAddHandler = new Hono().post(
  '/files.remote.add',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        external_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'Creator defined GUID for the file.' }),
        ),
        external_url: Schema.optionalKey(
          Schema.String.annotate({ description: 'URL of the remote file.' }),
        ),
        filetype: Schema.optionalKey(Schema.String.annotate({ description: 'type of file' })),
        indexable_file_contents: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A text file (txt, pdf, doc, etc.) containing textual search terms that are used to improve discovery of the remote file.',
          }),
        ),
        preview_image: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Preview of the document via `multipart/form-data`.',
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({ description: 'Title of the file being shared.' }),
        ),
        token: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Authentication token. Requires scope: `remote_files:write`',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
