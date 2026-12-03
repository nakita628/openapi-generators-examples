import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productSearchHandler = new Hono().get(
  '/product_search/:facets',
  sValidator('param', z.object({ facets: z.string().nullable().default('/') })),
  sValidator(
    'query',
    z.object({
      query: z.string().exactOptional(),
      simulationBehavior: z
        .enum(['default', 'skip', 'only1P'])
        .nullable()
        .default('default')
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .default(24),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .default(1),
        )
        .exactOptional(),
      sort: z
        .enum([
          'price:desc',
          'price:asc',
          'orders:desc',
          'name:desc',
          'name:asc',
          'release:desc',
          'discount:desc',
        ])
        .nullable()
        .exactOptional(),
      locale: z.string().nullable().exactOptional(),
      hideUnavailableItems: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
