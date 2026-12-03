import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const iconsHandler = new Hono()
  .get(
    '/icons/:set/:timeOfDay/:first',
    sValidator('param', z.object({ set: z.string(), timeOfDay: z.string(), first: z.string() })),
    sValidator(
      'query',
      z.object({
        size: z
          .union([
            z.enum(['small', 'medium', 'large']),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(10).max(500),
            ),
          ])
          .exactOptional(),
        fontsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(24),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/icons/:set/:timeOfDay/:first/:second',
    sValidator(
      'param',
      z.object({ set: z.string(), timeOfDay: z.string(), first: z.string(), second: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        size: z
          .union([
            z.enum(['small', 'medium', 'large']),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(10).max(500),
            ),
          ])
          .exactOptional(),
        fontsize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(24),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/icons', (c) => { throw new Error('Not implemented') })
