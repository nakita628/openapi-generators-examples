import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const filesRemoteRemoveHandler = new Hono().post(
  '/files.remote.remove',
  tbValidator(
    'form',
    Type.Object({
      external_id: Type.Optional(
        Type.String({ description: 'Creator defined GUID for the file.' }),
      ),
      file: Type.Optional(Type.String({ description: 'Specify a file by providing its ID.' })),
      token: Type.Optional(
        Type.String({ description: 'Authentication token. Requires scope: `remote_files:write`' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
