import { Hono } from 'hono'
import {
  getTaxRatesHandler,
  putTaxRatesHandler,
  postTaxRatesHandler,
  getTaxRatesTaxTypeHandler,
} from '../routes'

export const taxRatesHandler = new Hono()
  .get(
    '/TaxRates',
    getTaxRatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/TaxRates',
    putTaxRatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/TaxRates',
    postTaxRatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/TaxRates/:TaxType',
    getTaxRatesTaxTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
