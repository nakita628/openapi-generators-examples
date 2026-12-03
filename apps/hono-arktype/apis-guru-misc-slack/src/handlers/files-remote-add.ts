import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filesRemoteAddHandler = new Hono().post(
  '/files.remote.add',
  sValidator(
    'form',
    type({
      'external_id?': type('string').describe('Creator defined GUID for the file.'),
      'external_url?': type('string').describe('URL of the remote file.'),
      'filetype?': type('string').describe('type of file'),
      'indexable_file_contents?': type('string').describe(
        'A text file (txt, pdf, doc, etc.) containing textual search terms that are used to improve discovery of the remote file.',
      ),
      'preview_image?': type('string').describe(
        'Preview of the document via `multipart/form-data`.',
      ),
      'title?': type('string').describe('Title of the file being shared.'),
      'token?': type('string').describe(
        'Authentication token. Requires scope: `remote_files:write`',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
