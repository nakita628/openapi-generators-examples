import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ facets: v.optional(v.nullable(v.string()), '/') })),
  validator(
    'query',
    v.object({
      query: v.optional(v.string()),
      simulationBehavior: v.optional(
        v.nullable(v.picklist(['default', 'skip', 'only1P'])),
        'default',
      ),
      count: v.pipe(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          '24',
        ),
        v.metadata({ default: 24 }),
      ),
      page: v.pipe(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      sort: v.optional(
        v.nullable(
          v.picklist([
            'price:desc',
            'price:asc',
            'orders:desc',
            'name:desc',
            'name:asc',
            'release:desc',
            'discount:desc',
          ]),
        ),
      ),
      locale: v.optional(v.nullable(v.string())),
      hideUnavailableItems: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
