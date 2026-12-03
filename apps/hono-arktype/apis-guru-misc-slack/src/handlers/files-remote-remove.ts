import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const filesRemoteRemoveHandler = new Hono().post(
  '/files.remote.remove',
  sValidator(
    'form',
    type({
      'external_id?': type('string').describe('Creator defined GUID for the file.'),
      'file?': type('string').describe('Specify a file by providing its ID.'),
      'token?': type('string').describe(
        'Authentication token. Requires scope: `remote_files:write`',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
