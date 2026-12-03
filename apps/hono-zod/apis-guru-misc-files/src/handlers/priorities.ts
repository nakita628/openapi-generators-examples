import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const prioritiesHandler = new Hono().get(
  '/priorities',
  sValidator(
    'query',
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      path: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
