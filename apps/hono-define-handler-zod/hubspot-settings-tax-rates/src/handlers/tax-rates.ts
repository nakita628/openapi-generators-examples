import { Hono } from 'hono'
import {
  getTaxRates202609TaxRatesHandler,
  getTaxRates202609TaxRatesTaxRateGroupIdHandler,
} from '../routes'

export const taxRatesHandler = new Hono()
  .get(
    '/tax-rates/2026-09/tax-rates',
    getTaxRates202609TaxRatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tax-rates/2026-09/tax-rates/:taxRateGroupId',
    getTaxRates202609TaxRatesTaxRateGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
