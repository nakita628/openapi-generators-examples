import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const decodeStringHandler = new Hono().post(
  '/DecodeString',
  sValidator(
    'json',
    z
      .object({ source: z.string().meta({ description: 'Encoded string variable or text value' }) })
      .meta({ examples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
