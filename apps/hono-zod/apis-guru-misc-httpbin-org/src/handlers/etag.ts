import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const etagHandler = new Hono().get(
  '/etag/:etag',
  sValidator('param', z.object({ etag: z.string() })),
  sValidator(
    'header',
    z.object({
      'if-none-match': z.string().exactOptional(),
      'if-match': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
