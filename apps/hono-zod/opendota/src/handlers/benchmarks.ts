import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const benchmarksHandler = new Hono().get(
  '/benchmarks',
  sValidator(
    'query',
    z.object({
      hero_id: z.string(),
      bracket: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      role: z.enum(['core', 'support']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
