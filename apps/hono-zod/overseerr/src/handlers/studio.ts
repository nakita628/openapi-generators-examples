import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const studioHandler = new Hono().get(
  '/studio/:studioId',
  sValidator(
    'param',
    z.object({
      studioId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [2] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
