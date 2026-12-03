import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const filesRemoteRemoveHandler = new Hono().post(
  '/files.remote.remove',
  sValidator(
    'form',
    z.object({
      external_id: z
        .string()
        .meta({ description: 'Creator defined GUID for the file.' })
        .exactOptional(),
      file: z.string().meta({ description: 'Specify a file by providing its ID.' }).exactOptional(),
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `remote_files:write`' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
