import { Elysia } from 'elysia'
import { CartCatalogPriceRulesCountJsonModel } from './model'

export const cartCatalogPriceRulesCountJson = new Elysia().get(
  '/cart.catalog_price_rules.count.json',
  () => { throw new Error('Not implemented') },
  {
    response: { 200: CartCatalogPriceRulesCountJsonModel.CartCatalogPriceRulesCountResponse200 },
    detail: {
      tags: ['cart'],
      description: 'Get count of cart catalog price rules discounts.',
      operationId: 'CartCatalogPriceRulesCount',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
