import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const uploadHandler = new Hono().post(
  '/upload/tls/:certificate',
  sValidator('param', z.object({ certificate: z.enum(['ca', 'cert', 'key']) })),
  sValidator(
    'form',
    z.object({
      folder: z
        .string()
        .meta({
          description: 'Folder where the TLS file will be stored. Will be created if not existing',
        }),
      file: z.file().meta({ description: 'The file to upload' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
