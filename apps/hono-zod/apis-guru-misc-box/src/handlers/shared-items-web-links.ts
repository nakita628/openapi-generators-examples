import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sharedItemsWebLinksHandler = new Hono().get(
  '/shared_items#web_links',
  sValidator(
    'query',
    z.object({
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({ 'if-none-match': z.string().exactOptional(), boxapi: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
