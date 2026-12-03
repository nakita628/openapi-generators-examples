import { Hono } from 'hono'
import { getCurrencyConversionHandler } from '../routes'

export const currencyConversionHandler = new Hono().get(
  '/currency_conversion',
  getCurrencyConversionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
