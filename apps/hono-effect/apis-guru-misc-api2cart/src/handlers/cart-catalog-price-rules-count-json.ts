import { Hono } from 'hono'

export const cartCatalogPriceRulesCountJsonHandler = new Hono().get(
  '/cart.catalog_price_rules.count.json',
  (c) => { throw new Error('Not implemented') },
)
