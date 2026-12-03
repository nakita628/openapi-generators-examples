import { Hono } from 'hono'
import { getPricingCountryCurrencyCurrencyHandler } from '../routes'

export const pricingHandler = new Hono().get(
  '/pricing/:country?currency=:currency',
  getPricingCountryCurrencyCurrencyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
