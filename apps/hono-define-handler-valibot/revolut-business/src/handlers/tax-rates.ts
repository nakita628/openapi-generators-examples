import { Hono } from 'hono'
import {
  getTaxRatesHandler,
  postTaxRatesHandler,
  getTaxRatesTaxRateIdHandler,
  deleteTaxRatesTaxRateIdHandler,
  patchTaxRatesTaxRateIdHandler,
} from '../routes'

export const taxRatesHandler = new Hono()
  .get(
    '/tax-rates',
    getTaxRatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tax-rates',
    postTaxRatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tax-rates/:tax_rate_id',
    getTaxRatesTaxRateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tax-rates/:tax_rate_id',
    deleteTaxRatesTaxRateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tax-rates/:tax_rate_id',
    patchTaxRatesTaxRateIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
