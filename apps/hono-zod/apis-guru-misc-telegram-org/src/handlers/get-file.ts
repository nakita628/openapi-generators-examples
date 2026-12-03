import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getFileHandler = new Hono().post(
  '/getFile',
  sValidator(
    'json',
    z.object({ file_id: z.string().meta({ description: 'File identifier to get info about' }) }),
  ),
  sValidator(
    'form',
    z.object({ file_id: z.string().meta({ description: 'File identifier to get info about' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
