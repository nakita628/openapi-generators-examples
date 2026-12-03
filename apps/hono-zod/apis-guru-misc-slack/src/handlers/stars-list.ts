import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const starsListHandler = new Hono().get(
  '/stars.list',
  sValidator(
    'query',
    z.object({
      token: z.string().exactOptional(),
      count: z.string().exactOptional(),
      page: z.string().exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
