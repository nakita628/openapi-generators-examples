import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reviewsHandler = new Hono()
  .get(
    '/reviews/search.json',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        'critics-pick': z.enum(['Y', 'N']).exactOptional(),
        reviewer: z.string().exactOptional(),
        'publication-date': z.string().exactOptional(),
        'opening-date': z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        order: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reviews/:resource-type.json',
    sValidator('param', z.object({ 'resource-type': z.enum(['all', 'picks']) })),
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        order: z
          .enum(['by-title', 'by-publication-date', 'by-opening-date'])
          .default('by-publication-date')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
