import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const topfeedsHandler = new Hono().get(
  '/topfeeds/:tag/:mode',
  sValidator(
    'param',
    z.object({
      tag: z.string().meta({ examples: ['artificial-intelligence'] }),
      mode: z.string().meta({ examples: ['new'] }),
    }),
  ),
  sValidator(
    'query',
    z.object({
      after: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .meta({ examples: [10] })
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(25)
        .meta({ examples: [20] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
