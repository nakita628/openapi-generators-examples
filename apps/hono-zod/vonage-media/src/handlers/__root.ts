import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    z.object({
      order: z
        .enum(['ascending', 'descending'])
        .default('descending')
        .meta({ examples: ['ascending'] })
        .exactOptional(),
      page_index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .meta({ examples: [1] })
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .meta({ examples: [50] })
        .exactOptional(),
      start_time: z
        .string()
        .default('1 week ago')
        .meta({ examples: ['2020-01-01T14:00:00.000Z'] })
        .exactOptional(),
      end_time: z
        .string()
        .meta({ examples: ['2020-01-01T14:00:00.000Z'] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
