import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ModelResponseCartCatalogPriceRulesListSchema } from '../components'

export const cartCatalogPriceRulesListJsonHandler = new Hono().get(
  '/cart.catalog_price_rules.list.json',
  describeRoute({
    description: 'Get cart catalog price rules discounts.',
    operationId: 'CartCatalogPriceRulesList',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(ModelResponseCartCatalogPriceRulesListSchema) },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  validator(
    'query',
    type({
      'page_cursor?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ids?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
