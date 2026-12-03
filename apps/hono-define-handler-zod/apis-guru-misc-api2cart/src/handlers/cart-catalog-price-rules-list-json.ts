import { Hono } from 'hono'
import { getCartCatalogPriceRulesListJsonHandler } from '../routes'

export const cartCatalogPriceRulesListJsonHandler = new Hono().get(
  '/cart.catalog_price_rules.list.json',
  getCartCatalogPriceRulesListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
