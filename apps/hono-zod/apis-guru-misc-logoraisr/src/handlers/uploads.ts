import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const uploadsHandler = new Hono().post(
  '/uploads/',
  sValidator(
    'form',
    z.object({
      file: z
        .file()
        .meta({
          description: 'File which should be uploaded. Supported file types are: JPEG and PNG',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
