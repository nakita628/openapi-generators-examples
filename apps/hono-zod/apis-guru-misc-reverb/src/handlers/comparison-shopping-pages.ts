import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const comparisonShoppingPagesHandler = new Hono()
  .get('/comparison_shopping_pages', (c) => { throw new Error('Not implemented') })
  .get(
    '/comparison_shopping_pages/find',
    sValidator(
      'query',
      z.object({ id: z.string().exactOptional(), slug: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comparison_shopping_pages/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comparison_shopping_pages/:id/listings',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        condition: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/comparison_shopping_pages/:id/reviews',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
