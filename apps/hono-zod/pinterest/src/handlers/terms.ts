import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const termsHandler = new Hono()
  .get(
    '/terms/related',
    sValidator(
      'query',
      z.object({
        terms: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terms/suggested',
    sValidator(
      'query',
      z.object({
        term: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .default(4)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
