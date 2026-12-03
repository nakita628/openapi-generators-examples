import { Hono } from 'hono'
import {
  getEarningsRatesHandler,
  postEarningsRatesHandler,
  getEarningsRatesEarningsRateIDHandler,
} from '../routes'

export const earningsRatesHandler = new Hono()
  .get(
    '/EarningsRates',
    getEarningsRatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/EarningsRates',
    postEarningsRatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/EarningsRates/:EarningsRateID',
    getEarningsRatesEarningsRateIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
