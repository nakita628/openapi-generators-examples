import { Hono } from 'hono'
import { getCartCatalogPriceRulesCountJsonHandler } from '../routes'

export const cartCatalogPriceRulesCountJsonHandler = new Hono().get(
  '/cart.catalog_price_rules.count.json',
  getCartCatalogPriceRulesCountJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
