import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reviewsFormatHandler = new Hono().get(
  '/reviews.:format',
  sValidator('param', z.object({ format: z.enum(['json', 'jsonp']) })),
  sValidator(
    'query',
    z.object({
      isbn: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      title: z.string().exactOptional(),
      author: z.string().exactOptional(),
      'api-key': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
