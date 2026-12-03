import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const urlDecodeHandler = new Hono().post(
  '/URLDecode',
  sValidator(
    'json',
    z
      .object({ source: z.string().meta({ description: 'Encoded string variable or text value' }) })
      .meta({ examples: [{ source: 'The%20brown%20cow' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
