import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ecHandler = new Hono().get(
  '/ec',
  sValidator(
    'query',
    z.object({
      password: z.string(),
      outputFormat: z.string().exactOptional(),
      penalty: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      reqId: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
