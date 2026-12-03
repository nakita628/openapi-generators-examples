import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'result?': type({ 'catalog_price_rules_count?': 'string' }),
                'return_code?': 'number.integer',
                'return_message?': 'string',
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
