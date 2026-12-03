import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const topWriterHandler = new Hono().get(
  '/top_writer/:topic_slug',
  sValidator('param', z.object({ topic_slug: z.string().meta({ examples: ['relationships'] }) })),
  sValidator(
    'query',
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [10] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
