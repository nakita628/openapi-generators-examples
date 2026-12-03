import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const atozHandler = new Hono().get(
  '/atoz/:letter/programmes',
  sValidator('param', z.object({ letter: z.string().regex(/[a-z](0-9)/) })),
  sValidator(
    'query',
    z.object({
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      page: z.coerce.bigint().pipe(z.int64()),
      per_page: z.coerce.bigint().pipe(z.int64()),
      initial_child_count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(4),
        )
        .default(4),
      sort: z.literal('title'),
      sort_direction: z.enum(['asc', 'desc']),
      availability: z.enum(['all', 'available']).default('available'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
