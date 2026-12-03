import { Hono } from 'hono'
import { getCountryCountryCodeSalesTaxJurisdictionHandler } from '../routes'

export const countryHandler = new Hono().get(
  '/country/:countryCode/sales_tax_jurisdiction',
  getCountryCountryCodeSalesTaxJurisdictionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
