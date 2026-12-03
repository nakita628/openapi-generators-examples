import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const filesRemoteRemoveHandler = new Hono().post(
  '/files.remote.remove',
  sValidator(
    'form',
    v.partial(
      v.object({
        external_id: v.pipe(v.string(), v.description('Creator defined GUID for the file.')),
        file: v.pipe(v.string(), v.description('Specify a file by providing its ID.')),
        token: v.pipe(
          v.string(),
          v.description('Authentication token. Requires scope: `remote_files:write`'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
