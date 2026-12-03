import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const filesRemoteUpdateHandler = new Hono().post(
  '/files.remote.update',
  sValidator(
    'form',
    v.partial(
      v.object({
        external_id: v.pipe(v.string(), v.description('Creator defined GUID for the file.')),
        external_url: v.pipe(v.string(), v.description('URL of the remote file.')),
        file: v.pipe(v.string(), v.description('Specify a file by providing its ID.')),
        filetype: v.pipe(v.string(), v.description('type of file')),
        indexable_file_contents: v.pipe(
          v.string(),
          v.description(
            'File containing contents that can be used to improve searchability for the remote file.',
          ),
        ),
        preview_image: v.pipe(
          v.string(),
          v.description('Preview of the document via `multipart/form-data`.'),
        ),
        title: v.pipe(v.string(), v.description('Title of the file being shared.')),
        token: v.pipe(
          v.string(),
          v.description('Authentication token. Requires scope: `remote_files:write`'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
