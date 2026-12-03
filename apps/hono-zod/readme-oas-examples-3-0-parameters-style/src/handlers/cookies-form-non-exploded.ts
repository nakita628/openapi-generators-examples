import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cookiesFormNonExplodedHandler = new Hono().get(
  '/cookies#formNonExploded',
  sValidator(
    'cookie',
    z.object({
      primitive: z.string().exactOptional(),
      array: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      object: z
        .object({ name: z.string().exactOptional(), description: z.string().exactOptional() })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
