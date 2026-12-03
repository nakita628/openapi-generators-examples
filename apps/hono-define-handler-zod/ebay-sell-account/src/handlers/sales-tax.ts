import { Hono } from 'hono'
import {
  getSalesTaxHandler,
  getSalesTaxCountryCodeJurisdictionIdHandler,
  putSalesTaxCountryCodeJurisdictionIdHandler,
  deleteSalesTaxCountryCodeJurisdictionIdHandler,
} from '../routes'

export const salesTaxHandler = new Hono()
  .get(
    '/sales_tax',
    getSalesTaxHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sales_tax/:countryCode/:jurisdictionId',
    getSalesTaxCountryCodeJurisdictionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sales_tax/:countryCode/:jurisdictionId',
    putSalesTaxCountryCodeJurisdictionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sales_tax/:countryCode/:jurisdictionId',
    deleteSalesTaxCountryCodeJurisdictionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
