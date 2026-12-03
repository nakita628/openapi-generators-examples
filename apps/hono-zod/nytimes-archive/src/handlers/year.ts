import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const yearHandler = new Hono().get(
  '/:year/:month.json',
  sValidator(
    'param',
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1851).max(2030),
        )
        .default(2016),
      month: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(12),
        )
        .default(1),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
