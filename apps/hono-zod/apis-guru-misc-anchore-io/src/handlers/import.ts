import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const importHandler = new Hono().post(
  '/import/images',
  sValidator(
    'form',
    z.object({ archive_file: z.file().meta({ description: 'anchore image tar archive.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
