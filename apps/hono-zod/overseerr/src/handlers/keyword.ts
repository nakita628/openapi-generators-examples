import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const keywordHandler = new Hono().get(
  '/keyword/:keywordId',
  sValidator(
    'param',
    z.object({
      keywordId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [1] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
