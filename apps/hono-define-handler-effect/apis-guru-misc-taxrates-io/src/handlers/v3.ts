import { Hono } from 'hono'
import { getV3TaxRatesHandler } from '../routes'

export const v3Handler = new Hono().get(
  '/v3/tax/rates',
  getV3TaxRatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
