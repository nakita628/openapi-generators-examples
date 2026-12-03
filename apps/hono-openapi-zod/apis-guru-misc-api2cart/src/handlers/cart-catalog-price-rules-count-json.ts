import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const cartCatalogPriceRulesCountJsonHandler = new Hono().get(
  '/cart.catalog_price_rules.count.json',
  describeRoute({
    description: 'Get count of cart catalog price rules discounts.',
    operationId: 'CartCatalogPriceRulesCount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z
                  .object({ catalog_price_rules_count: z.string().exactOptional() })
                  .exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
              }),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  (c) => { throw new Error('Not implemented') },
)
