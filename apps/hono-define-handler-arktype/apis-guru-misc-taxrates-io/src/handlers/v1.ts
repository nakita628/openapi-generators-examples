import { Hono } from 'hono'
import { getV1TaxCountrycodeHandler, getV1TaxIpHandler } from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/tax/countrycode',
    getV1TaxCountrycodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tax/ip',
    getV1TaxIpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
