import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filesRemoteUpdateHandler = new Hono().post(
  '/files.remote.update',
  sValidator(
    'form',
    type({
      'external_id?': type('string').describe('Creator defined GUID for the file.'),
      'external_url?': type('string').describe('URL of the remote file.'),
      'file?': type('string').describe('Specify a file by providing its ID.'),
      'filetype?': type('string').describe('type of file'),
      'indexable_file_contents?': type('string').describe(
        'File containing contents that can be used to improve searchability for the remote file.',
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
