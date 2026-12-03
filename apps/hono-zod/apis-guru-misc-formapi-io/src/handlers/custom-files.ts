import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const customFilesHandler = new Hono().post(
  '/custom_files',
  sValidator(
    'json',
    z
      .strictObject({ cache_id: z.string().min(1) })
      .meta({ examples: [{ cache_id: '00000000000000001.pdf' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
