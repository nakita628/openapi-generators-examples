import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const filesRemoteRemoveHandler = new Hono().post(
  '/files.remote.remove',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        external_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'Creator defined GUID for the file.' }),
        ),
        file: Schema.optionalKey(
          Schema.String.annotate({ description: 'Specify a file by providing its ID.' }),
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
