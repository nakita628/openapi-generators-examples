import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const queryExtensionHandler = new Hono().get(
  '/query.:extension',
  sValidator('param', z.object({ extension: z.enum(['atom', 'rss', 'html', 'json']) })),
  sValidator(
    'query',
    z.object({
      q: z.string(),
      start: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      count: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      subdomains: z.string().exactOptional(),
      inUrlPrefixes: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
