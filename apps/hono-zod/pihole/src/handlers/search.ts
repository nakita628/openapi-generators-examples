import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const searchHandler = new Hono().get(
  '/search/:domain',
  sValidator(
    'param',
    z.object({
      domain: z
        .string()
        .default('')
        .meta({ examples: ['doubleclick.net'] }),
    }),
  ),
  sValidator(
    'query',
    z.object({
      partial: z
        .stringbool()
        .default(false)
        .meta({ examples: [false] })
        .exactOptional(),
      N: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .meta({ examples: [20] })
        .exactOptional(),
      debug: z
        .stringbool()
        .default(false)
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
