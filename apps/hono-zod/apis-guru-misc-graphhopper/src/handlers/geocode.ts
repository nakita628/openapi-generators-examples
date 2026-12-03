import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const geocodeHandler = new Hono().get(
  '/geocode',
  sValidator(
    'query',
    z.object({
      q: z.string().exactOptional(),
      locale: z.string().default('en').exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      reverse: z.stringbool().default(false).exactOptional(),
      debug: z.stringbool().default(false).exactOptional(),
      point: z.string().exactOptional(),
      provider: z.string().default('default').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
