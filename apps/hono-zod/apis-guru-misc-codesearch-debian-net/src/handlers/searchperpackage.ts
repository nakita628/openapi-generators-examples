import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchperpackageHandler = new Hono().get(
  '/searchperpackage',
  sValidator(
    'query',
    z.object({
      query: z.string(),
      match_mode: z.enum(['literal', 'regexp']).default('regexp').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
