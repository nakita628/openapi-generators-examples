import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ProductSearchSchema } from '../components'

export const productSearchHandler = new Hono().get(
  '/product_search/:facets',
  describeRoute({
    description: 'Lists the products for a given query.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ProductSearchSchema) } },
        description: 'List of products for the given query.',
      },
    },
    summary: 'Get list of products for a query',
    tags: ['Product List Page'],
  }),
  validator('param', z.object({ facets: z.string().nullable().default('/') })),
  validator(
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
