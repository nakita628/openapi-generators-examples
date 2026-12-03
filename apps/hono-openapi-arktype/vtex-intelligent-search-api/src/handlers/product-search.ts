import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('param', type({ facets: 'string | null' })),
  validator(
    'query',
    type({
      'query?': 'string',
      'simulationBehavior?': "'default' | 'skip' | 'only1P' | null",
      'count?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'page?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'sort?':
        "'price:desc' | 'price:asc' | 'orders:desc' | 'name:desc' | 'name:asc' | 'release:desc' | 'discount:desc' | null",
      'locale?': 'string | null',
      'hideUnavailableItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
