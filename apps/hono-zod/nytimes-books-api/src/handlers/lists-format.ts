import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listsFormatHandler = new Hono().get(
  '/lists.:format',
  sValidator('param', z.object({ format: z.enum(['json', 'jsonp']) })),
  sValidator(
    'query',
    z.object({
      list: z.string().exactOptional(),
      'weeks-on-list': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'bestsellers-date': z.iso.datetime({ offset: true }).exactOptional(),
      date: z.string().exactOptional(),
      isbn: z.string().exactOptional(),
      'published-date': z.string().exactOptional(),
      rank: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'rank-last-week': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().multipleOf(20),
        )
        .exactOptional(),
      'sort-order': z.enum(['ASC', 'DESC']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
