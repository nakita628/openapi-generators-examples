import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statsHandler = new Hono().get(
  '/stats',
  sValidator(
    'query',
    z.object({
      format: z.enum(['json', 'jsonp', 'msgpack', 'html']).exactOptional(),
      start: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      end: z.string().default('now').exactOptional(),
      direction: z.enum(['forwards', 'backwards']).default('backwards').exactOptional(),
      unit: z.enum(['minute', 'hour', 'day', 'month']).default('minute').exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'x-ably-version': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
