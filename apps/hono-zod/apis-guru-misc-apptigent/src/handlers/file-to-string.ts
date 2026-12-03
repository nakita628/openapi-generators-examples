import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const fileToStringHandler = new Hono().post(
  '/FileToString',
  sValidator(
    'form',
    z.object({ file: z.file().meta({ description: 'Source file (10MB limit)' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
