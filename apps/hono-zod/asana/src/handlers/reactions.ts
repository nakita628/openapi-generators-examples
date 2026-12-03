import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reactionsHandler = new Hono().get(
  '/reactions',
  sValidator(
    'query',
    z.object({
      opt_pretty: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      target: z.string(),
      emoji_base: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
